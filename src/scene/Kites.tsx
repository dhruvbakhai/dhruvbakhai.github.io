import { extend, type ThreeElement, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { BufferGeometry, DoubleSide, type Group, Line, Shape, Vector3 } from 'three'
import { colors } from './blocks'

// React already has a <line> for SVG, so the 3D one needs its own name.
extend({ ThreeLine: Line })
declare module '@react-three/fiber' {
  interface ThreeElements {
    threeLine: ThreeElement<typeof Line>
  }
}

type Kite = { at: [number, number, number]; from: [number, number, number]; size: number; top: string; bottom: string }

const kites: Kite[] = [
  { at: [6.4, 6.4, -3], from: [3, 2.7, -1.3], size: 1.15, top: colors.pink, bottom: colors.white },
  { at: [1.6, 4.4, -4], from: [2, 2, -1.3], size: 0.8, top: colors.green, bottom: colors.yellow },
  { at: [9.4, 5, -4.5], from: [8.6, 3.9, -0.4], size: 0.75, top: colors.white, bottom: colors.teal },
  { at: [-6.6, 5, -4.5], from: [-8.5, 1.4, -1.1], size: 0.95, top: colors.teal, bottom: colors.pink },
  { at: [-0.6, 5, -6], from: [-3.6, 2.1, -6.1], size: 0.7, top: colors.brick, bottom: colors.white },
]

// Two triangles that meet across the middle, like the two-colour paper kites of Uttarayan.
function halfKite(up: 1 | -1) {
  const s = new Shape()
  s.moveTo(-0.62, 0)
  s.lineTo(0, 0.62 * up)
  s.lineTo(0.62, 0)
  s.closePath()
  return s
}

function FlyingKite({ at, from, size, top, bottom }: Kite) {
  const kite = useRef<Group>(null)
  const [upper, lower] = useMemo(() => [halfKite(1), halfKite(-1)], [])
  const thread = useMemo(() => {
    const [a, b] = [new Vector3(...from), new Vector3(...at)]
    const middle = a.clone().lerp(b, 0.5).add(new Vector3(0, -0.5, 0))
    return new BufferGeometry().setFromPoints([a, middle, b])
  }, [at, from])

  useFrame(({ clock }) => {
    const time = clock.elapsedTime + at[0]
    kite.current!.rotation.z = Math.sin(time * 1.1) * 0.28
    kite.current!.rotation.y = Math.sin(time * 0.7) * 0.4
  })

  return (
    <>
      <group ref={kite} position={at} scale={size}>
        {[{ shape: upper, color: top }, { shape: lower, color: bottom }].map(({ shape, color }) => (
          <mesh key={color}>
            <shapeGeometry args={[shape]} />
            <meshBasicMaterial color={color} side={DoubleSide} />
          </mesh>
        ))}
        <mesh position={[0, -0.72, 0]} rotation={[0, 0, Math.PI / 4]}>
          <planeGeometry args={[0.24, 0.24]} />
          <meshBasicMaterial color={top} side={DoubleSide} />
        </mesh>
      </group>
      <threeLine>
        <primitive object={thread} attach="geometry" />
        <lineBasicMaterial color={colors.ink} transparent opacity={0.45} />
      </threeLine>
    </>
  )
}

export const Kites = () => kites.map((kite) => <FlyingKite key={kite.at.join()} {...kite} />)
