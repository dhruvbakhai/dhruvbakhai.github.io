import { useEffect, useRef } from 'react'

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const vertexCode = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }
`

// Draws folded cloth. "height" bends a plain surface a few times, and the light comes from how
// steep the surface is at each point.
const fragmentCode = `
precision highp float;
uniform vec2 size;
uniform vec2 pointer;
uniform float time;

float height(vec2 p) {
  p += (pointer - 0.5) * 0.35;
  for (float i = 1.0; i < 5.0; i++) {
    p.x += 0.62 / i * sin(i * 1.5 * p.y + time * 0.16 + i * 1.7);
    p.y += 0.55 / i * cos(i * 1.3 * p.x - time * 0.12 + i * 0.6);
  }
  return 0.5 + 0.5 * sin(p.x * 2.6 + p.y * 1.9);
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * size) / min(size.x, size.y) * 1.7;
  p = mat2(0.86, -0.5, 0.5, 0.86) * p;

  float e = 0.012;
  float h = height(p);
  vec3 slope = normalize(vec3(h - height(p + vec2(e, 0.0)), h - height(p + vec2(0.0, e)), e * 3.2));
  vec3 light = normalize(vec3(-0.5, 0.65, 0.55));

  float soft = 0.5 + 0.5 * dot(slope, light);
  float shine = pow(max(dot(reflect(-light, slope), vec3(0.0, 0.0, 1.0)), 0.0), 5.0);

  vec3 color = mix(vec3(0.02, 0.024, 0.034), vec3(0.34, 0.41, 0.54), pow(soft, 2.6));
  color *= 0.45 + 0.75 * h;
  color += vec3(1.0, 0.84, 0.72) * shine * 0.42;

  // A little noise hides the bands that dark gradients show on some screens.
  color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.018;
  gl_FragColor = vec4(color, 1.0);
}
`

function buildProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!
  for (const [type, code] of [[gl.VERTEX_SHADER, vertexCode], [gl.FRAGMENT_SHADER, fragmentCode]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, code)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

// The moving background of the first screen. Without WebGL, the CSS gradient behind it shows.
export function Silk() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const gl = canvas.getContext('webgl', { antialias: false })
    const program = gl && buildProgram(gl)
    if (!gl || !program) return

    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const corner = gl.getAttribLocation(program, 'corner')
    gl.enableVertexAttribArray(corner)
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)
    const [size, pointer, time] = ['size', 'pointer', 'time'].map((name) => gl.getUniformLocation(program, name))

    const target = { x: 0.5, y: 0.5 }
    const now = { x: 0.5, y: 0.5 }
    let frame = 0

    function draw(milliseconds: number) {
      now.x += (target.x - now.x) * 0.04
      now.y += (target.y - now.y) * 0.04
      gl!.uniform2f(size, canvas.width, canvas.height)
      gl!.uniform2f(pointer, now.x, now.y)
      gl!.uniform1f(time, 20 + milliseconds / 1000)
      gl!.drawArrays(gl!.TRIANGLES, 0, 3)
    }
    function loop(milliseconds: number) {
      draw(milliseconds)
      frame = requestAnimationFrame(loop)
    }

    // The cloth is soft, so fewer pixels look the same and save battery.
    const resizer = new ResizeObserver(() => {
      canvas.width = Math.round(canvas.clientWidth * 0.8)
      canvas.height = Math.round(canvas.clientHeight * 0.8)
      gl.viewport(0, 0, canvas.width, canvas.height)
      draw(calm ? 0 : performance.now())
    })
    resizer.observe(canvas)

    // Stops drawing when the first screen is scrolled away.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !calm) frame = requestAnimationFrame(loop)
    })
    watcher.observe(canvas)

    function onMove(event: PointerEvent) {
      target.x = event.clientX / window.innerWidth
      target.y = 1 - event.clientY / window.innerHeight
    }
    window.addEventListener('pointermove', onMove)

    return () => {
      cancelAnimationFrame(frame)
      resizer.disconnect()
      watcher.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas className="silk" ref={canvasRef} aria-hidden="true" />
}
