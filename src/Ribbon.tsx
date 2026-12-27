import { useEffect, useRef } from 'react'

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const points = 110

// A ribbon made of thin lines. It bends along its length and slowly twists, so its sides cross.
function drawRibbon(paint: CanvasRenderingContext2D, width: number, height: number, time: number, lean: number) {
  const lines = width < 600 ? 34 : 58
  const color = paint.createLinearGradient(0, height, width, 0)
  color.addColorStop(0, '#12b981')
  color.addColorStop(0.42, '#1597e5')
  color.addColorStop(1, '#2146f0')

  paint.clearRect(0, 0, width, height)
  paint.strokeStyle = color
  paint.lineWidth = 1.3

  for (let line = 0; line < lines; line++) {
    const across = (line / (lines - 1)) * 2 - 1 // -1 is one edge of the ribbon, 1 is the other
    paint.globalAlpha = 0.28 + 0.6 * Math.abs(across) ** 2
    paint.beginPath()
    for (let point = 0; point <= points; point++) {
      const along = point / points
      const twist = along * 5.2 + time * 0.35 + lean
      const middle = 0.56 + 0.15 * Math.sin(along * 4.4 + time * 0.22 + 2.4)
      const half = 0.24 + 0.05 * Math.sin(along * 3 - time * 0.18)
      const x = (along * 1.16 - 0.08 + across * half * 0.34 * Math.sin(twist)) * width
      const y = (middle + across * half * Math.cos(twist)) * height
      if (point === 0) paint.moveTo(x, y)
      else paint.lineTo(x, y)
    }
    paint.stroke()
  }
}

export function Ribbon() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const paint = canvas.getContext('2d')!
    const sharpness = Math.min(window.devicePixelRatio, 2)
    let frame = 0
    let lean = 0
    let wantedLean = 0

    function draw(milliseconds: number) {
      lean += (wantedLean - lean) * 0.04
      paint.setTransform(sharpness, 0, 0, sharpness, 0, 0)
      drawRibbon(paint, canvas.clientWidth, canvas.clientHeight, milliseconds / 1000, lean)
    }
    function loop(milliseconds: number) {
      draw(milliseconds)
      frame = requestAnimationFrame(loop)
    }

    const resizer = new ResizeObserver(() => {
      canvas.width = canvas.clientWidth * sharpness
      canvas.height = canvas.clientHeight * sharpness
      draw(calm ? 0 : performance.now())
    })
    resizer.observe(canvas)

    // Stops drawing when the first screen is scrolled away, to save battery.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !calm) frame = requestAnimationFrame(loop)
    })
    watcher.observe(canvas)

    // The ribbon turns a little with the mouse.
    const onMove = (event: PointerEvent) => {
      wantedLean = (event.clientX / window.innerWidth - 0.5) * 1.4
    }
    window.addEventListener('pointermove', onMove)

    return () => {
      cancelAnimationFrame(frame)
      resizer.disconnect()
      watcher.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas className="ribbon" ref={canvasRef} aria-hidden="true" />
}
