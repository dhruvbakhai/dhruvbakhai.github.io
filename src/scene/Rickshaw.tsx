import { useMemo } from 'react'
import { Shape } from 'three'
import { colors } from './blocks'

// The two shapes are the side view of an auto-rickshaw. They are pulled out to its full width.
function bodyShape() {
  const s = new Shape()
  s.moveTo(-0.66, 0.2)
  s.lineTo(-0.68, 0.58)
  s.lineTo(-0.12, 0.58)
  s.lineTo(-0.1, 0.27)
  s.lineTo(0.2, 0.27)
  s.lineTo(0.27, 0.56)
  s.quadraticCurveTo(0.5, 0.62, 0.62, 0.5)
  s.quadraticCurveTo(0.76, 0.38, 0.74, 0.25)
  s.lineTo(0.3, 0.17)
  s.closePath()
  return s
}

function roofShape() {
  const s = new Shape()
  s.moveTo(-0.7, 0.58)
  s.lineTo(-0.7, 0.92)
  s.quadraticCurveTo(-0.68, 1.16, -0.44, 1.16)
  s.lineTo(0.28, 1.13)
  s.quadraticCurveTo(0.44, 1.11, 0.46, 1.02)
  s.lineTo(-0.36, 1.05)
  s.quadraticCurveTo(-0.56, 1.05, -0.56, 0.9)
  s.lineTo(-0.56, 0.58)
  s.closePath()
  return s
}

const width = 0.74
const wheels: [number, number][] = [[-0.42, 0.36], [-0.42, -0.36], [0.52, 0]]

export function Rickshaw() {
  const [body, roof] = useMemo(() => [bodyShape(), roofShape()], [])
  const pull = { depth: width, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2 }

  return (
    <group scale={1.3}>
      <mesh castShadow position={[0, 0, -width / 2]}>
        <extrudeGeometry args={[body, pull]} />
        <meshStandardMaterial color={colors.green} roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0, 0, -width / 2]}>
        <extrudeGeometry args={[roof, pull]} />
        <meshStandardMaterial color={colors.yellow} roughness={0.6} />
      </mesh>

      {/* Windscreen and its frame */}
      <mesh position={[0.45, 0.82, 0]} rotation={[0, 0, 0.16]}>
        <boxGeometry args={[0.02, 0.44, width - 0.08]} />
        <meshStandardMaterial color="#bfeef0" transparent opacity={0.55} roughness={0.1} />
      </mesh>
      {[-1, 0, 1].map((side) => (
        <mesh key={side} position={[0.46, 0.82, side * (width / 2)]} rotation={[0, 0, 0.16]}>
          <boxGeometry args={[0.035, 0.48, 0.035]} />
          <meshStandardMaterial color={colors.ink} />
        </mesh>
      ))}

      {/* Back seat and driver */}
      <mesh position={[-0.35, 0.68, 0]}>
        <boxGeometry args={[0.3, 0.16, width - 0.1]} />
        <meshStandardMaterial color={colors.pink} />
      </mesh>
      <mesh castShadow position={[0.08, 0.62, 0]}>
        <capsuleGeometry args={[0.12, 0.2, 4, 12]} />
        <meshStandardMaterial color="#c79a5b" />
      </mesh>
      <mesh castShadow position={[0.1, 0.92, 0]}>
        <sphereGeometry args={[0.1, 16, 12]} />
        <meshStandardMaterial color={colors.wood} />
      </mesh>

      <mesh position={[0.72, 0.42, 0]}>
        <sphereGeometry args={[0.08, 16, 12]} />
        <meshBasicMaterial color="#fff7d6" />
      </mesh>
      {wheels.map(([x, z]) => (
        <mesh key={`${x}${z}`} castShadow position={[x, 0.17, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.1, 20]} />
          <meshStandardMaterial color={colors.ink} />
        </mesh>
      ))}
    </group>
  )
}
