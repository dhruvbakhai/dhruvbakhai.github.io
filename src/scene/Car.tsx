import { useMemo } from 'react'
import { Shape } from 'three'
import { colors } from './blocks'
import { Glow } from './Glow'

// The two shapes are the side view of the car. They are pulled out to its full width.
function bodyShape() {
  const s = new Shape()
  s.moveTo(-0.86, 0.16)
  s.lineTo(-0.88, 0.4)
  s.quadraticCurveTo(-0.86, 0.47, -0.7, 0.48)
  s.lineTo(0.3, 0.46)
  s.quadraticCurveTo(0.8, 0.42, 0.88, 0.3)
  s.lineTo(0.88, 0.16)
  s.closePath()
  return s
}

function cabinShape() {
  const s = new Shape()
  s.moveTo(-0.74, 0.47)
  s.quadraticCurveTo(-0.42, 0.74, -0.12, 0.74)
  s.quadraticCurveTo(0.12, 0.74, 0.42, 0.45)
  s.closePath()
  return s
}

const wheels = [-0.52, 0.54].flatMap((x) => [-0.36, 0.36].map((z) => [x, z]))

export function Car() {
  const [body, cabin] = useMemo(() => [bodyShape(), cabinShape()], [])
  const smooth = { bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }

  return (
    <group scale={1.05}>
      <mesh castShadow position={[0, 0, -0.36]}>
        <extrudeGeometry args={[body, { depth: 0.72, ...smooth }]} />
        <meshStandardMaterial color="#f4f7fb" roughness={0.3} emissive="#8fa3c4" emissiveIntensity={0.25} />
      </mesh>
      <mesh castShadow position={[0, 0, -0.29]}>
        <extrudeGeometry args={[cabin, { depth: 0.58, ...smooth }]} />
        <meshStandardMaterial color="#10141b" roughness={0.15} />
      </mesh>
      {wheels.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.17, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.1, 20]} />
          <meshStandardMaterial color="#090b0e" />
        </mesh>
      ))}

      {/* Lights, front and back */}
      <mesh position={[0.9, 0.3, 0]}>
        <boxGeometry args={[0.04, 0.05, 0.7]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[-0.9, 0.38, 0]}>
        <boxGeometry args={[0.04, 0.05, 0.7]} />
        <meshBasicMaterial color="#ff4d4d" />
      </mesh>
      <Glow at={[1.9, 0.05, 0]} size={[2.6, 1.5]} color={colors.white} strength={0.75} />
      <Glow at={[-1.1, 0.05, 0]} size={[1, 1]} color="#ff4d4d" strength={0.5} />
    </group>
  )
}
