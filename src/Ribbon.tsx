import { useEffect, useRef } from 'react'

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const points = 140

// Reads three page colours as red, green and blue from 0 to 1, the way the graphics card wants them.
function readColors(names: string[]) {
  const page = getComputedStyle(document.documentElement)
  return names.flatMap((name) => {
    const hex = parseInt(page.getPropertyValue(name).trim().slice(1), 16)
    return [hex >> 16, (hex >> 8) & 255, hex & 255].map((part) => part / 255)
  })
}

// The graphics card works out every point, so the page itself has almost nothing to do.
// A ribbon made of thin lines. It bends along its length and slowly twists, so its sides cross.
const placePoints = `#version 300 es
uniform vec2 size;
uniform float time, lean, lines, thickness;
out float edge, strength;
out vec2 place;

vec2 pointAt(float along, float across) {
  float twist = along * 5.2 + time * 0.35 + lean;
  float middle = 0.56 + 0.15 * sin(along * 4.4 + time * 0.22 + 2.4);
  float halfWidth = 0.24 + 0.05 * sin(along * 3.0 - time * 0.18);
  return size * vec2(
    along * 1.16 - 0.08 + across * halfWidth * 0.34 * sin(twist),
    middle + across * halfWidth * cos(twist)
  );
}

void main() {
  float along = float(gl_VertexID / 2) / ${points}.0;
  float across = float(gl_InstanceID) / (lines - 1.0) * 2.0 - 1.0; // -1 and 1 are the ribbon's edges
  vec2 here = pointAt(along, across);
  vec2 direction = normalize(pointAt(along + 0.002, across) - here);
  float side = float(gl_VertexID % 2) * 2.0 - 1.0;
  edge = side * (thickness * 0.5 + 1.0);
  here += vec2(-direction.y, direction.x) * edge;
  strength = 0.28 + 0.6 * across * across;
  place = here / size;
  gl_Position = vec4(place.x * 2.0 - 1.0, 1.0 - place.y * 2.0, 0.0, 1.0);
}`

const colorPoints = `#version 300 es
precision highp float;
uniform float thickness, fade;
uniform vec3 colors[3];
in float edge, strength;
in vec2 place;
out vec4 color;

void main() {
  float position = clamp((place.x + 1.0 - place.y) * 0.5, 0.0, 1.0);
  vec3 mixed = position < 0.42 ? mix(colors[0], colors[1], position / 0.42) : mix(colors[1], colors[2], (position - 0.42) / 0.58);
  float cover = clamp(thickness * 0.5 + 0.5 - abs(edge), 0.0, 1.0);
  float shown = mix(1.0, clamp((place.x - 0.06) / 0.42, 0.0, 1.0), fade);
  float alpha = cover * strength * shown;
  color = vec4(mixed * alpha, alpha);
}`

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, placePoints], [gl.FRAGMENT_SHADER, colorPoints]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return program
}

export function Ribbon({ night = false }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    // Without a real graphics card the ribbon is a still picture, because moving it would slow the page.
    const fast = canvas.getContext('webgl2', { antialias: false, failIfMajorPerformanceCaveat: true })
    const gl = fast ?? canvas.getContext('webgl2', { antialias: false })
    if (!gl) return
    let moves = fast !== null && !calm

    const program = createProgram(gl)
    gl.useProgram(program)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    const set = (name: string, value: number) => gl.uniform1f(gl.getUniformLocation(program, name), value)
    gl.uniform3fv(gl.getUniformLocation(program, 'colors'), readColors(night ? ['--warm', '--mid', '--mid-dark'] : ['--warm-dark', '--fresh', '--accent']))
    const timeSpot = gl.getUniformLocation(program, 'time')
    const leanSpot = gl.getUniformLocation(program, 'lean')

    const sharpness = Math.min(window.devicePixelRatio, 2)
    let lines = 58
    let frame = 0
    let time = 0
    let last = 0
    let slowFrames = 0
    let lean = 0
    let wantedLean = 0

    function draw() {
      gl!.uniform1f(timeSpot, time)
      gl!.uniform1f(leanSpot, lean)
      gl!.clear(gl!.COLOR_BUFFER_BIT)
      gl!.drawArraysInstanced(gl!.TRIANGLE_STRIP, 0, (points + 1) * 2, lines)
    }

    function loop(now: number) {
      const passed = now - last
      last = now
      // If this device can't keep up, the ribbon stops and the page stays smooth.
      slowFrames = passed > 30 ? slowFrames + 1 : Math.max(0, slowFrames - 0.25)
      if (slowFrames > 25) {
        moves = false
        return
      }
      time += Math.min(passed, 50) / 1000
      lean += (wantedLean - lean) * (1 - Math.exp(-passed / 400))
      draw()
      frame = requestAnimationFrame(loop)
    }

    const resizer = new ResizeObserver(() => {
      const width = canvas.clientWidth
      canvas.width = width * sharpness
      canvas.height = canvas.clientHeight * sharpness
      lines = width < 600 ? 34 : 58
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(gl.getUniformLocation(program, 'size'), canvas.width, canvas.height)
      set('lines', lines)
      set('thickness', 1.3 * sharpness)
      set('fade', width < document.body.clientWidth ? 1 : 0) // next to the text it fades out
      draw()
    })
    resizer.observe(canvas)

    // Moves only while it is on the screen.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting || !moves) return
      last = performance.now()
      frame = requestAnimationFrame(loop)
    })
    watcher.observe(canvas)

    // The ribbon turns a little with the mouse.
    const onMove = (event: PointerEvent) => {
      wantedLean = (event.clientX / window.innerWidth - 0.5) * 1.4
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      resizer.disconnect()
      watcher.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [night])

  return <canvas className="ribbon" ref={canvasRef} aria-hidden="true" />
}
