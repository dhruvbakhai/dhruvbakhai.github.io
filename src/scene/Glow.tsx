import { AdditiveBlending, CanvasTexture } from 'three'

// A soft round spot of light. Painted once and used by every lamp, which is much cheaper than
// real lights.
function paintSpot() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const paint = canvas.getContext('2d')!
  const fade = paint.createRadialGradient(64, 64, 0, 64, 64, 64)
  fade.addColorStop(0, 'rgba(255,255,255,1)')
  fade.addColorStop(0.35, 'rgba(255,255,255,0.35)')
  fade.addColorStop(1, 'rgba(255,255,255,0)')
  paint.fillStyle = fade
  paint.fillRect(0, 0, 128, 128)
  return new CanvasTexture(canvas)
}

const spot = paintSpot()

type Props = { at: [number, number, number]; size: [number, number]; color: string; strength: number }

export function Glow({ at, size, color, strength }: Props) {
  return (
    <mesh position={at} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={spot} color={color} opacity={strength} transparent depthWrite={false} blending={AdditiveBlending} />
    </mesh>
  )
}
