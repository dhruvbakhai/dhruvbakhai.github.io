import { useFrame } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef } from 'react'
import { Color, type Group, type InstancedMesh, type Mesh, type MeshBasicMaterial, Object3D, Path, Shape } from 'three'
import { blocks, colors, lamps, trees } from './blocks'
import { Glow } from './Glow'
import { road } from './road'

const flat = [-Math.PI / 2, 0, 0] as const

// One side of the river. The other side is the same shape, mirrored.
function bankShape(side: 1 | -1) {
  const s = new Shape()
  const [inner, outer, far, round] = [1.3 * side, 10.4 * side, 7.6, 2.6]
  s.moveTo(inner, -far)
  s.lineTo(outer - round * side, -far)
  s.quadraticCurveTo(outer, -far, outer, -far + round)
  s.lineTo(outer, far - round)
  s.quadraticCurveTo(outer, far, outer - round * side, far)
  s.lineTo(inner, far)
  s.closePath()
  return s
}

function roadShape() {
  const s = new Shape()
  const half = road.width / 2
  s.absellipse(0, 0, road.x + half, road.z + half, 0, Math.PI * 2)
  const hole = new Path()
  hole.absellipse(0, 0, road.x - half, road.z - half, 0, Math.PI * 2)
  s.holes.push(hole)
  return s
}

// A stone gate with three arches, after the Teen Darwaza in the old city.
function gateShape() {
  const s = new Shape()
  s.moveTo(-1.8, 0)
  s.lineTo(-1.8, 1.9)
  s.lineTo(1.8, 1.9)
  s.lineTo(1.8, 0)
  s.closePath()
  for (const [x, w, h] of [[-1.15, 0.34, 0.85], [0, 0.46, 1.05], [1.15, 0.34, 0.85]]) {
    const arch = new Path()
    arch.moveTo(x - w, 0.001)
    arch.lineTo(x - w, h * 0.65)
    arch.quadraticCurveTo(x - w, h * 1.15, x, h * 1.45)
    arch.quadraticCurveTo(x + w, h * 1.15, x + w, h * 0.65)
    arch.lineTo(x + w, 0.001)
    arch.closePath()
    s.holes.push(arch)
  }
  return s
}

function Blocks({ lit }: { lit: boolean }) {
  const mesh = useRef<InstancedMesh>(null)
  const mine = useMemo(() => blocks.filter((block) => Boolean(block.lit) === lit), [lit])
  useLayoutEffect(() => {
    const thing = new Object3D()
    mine.forEach(({ at, size, color, turn = 0 }, i) => {
      thing.position.set(at[0], at[1] + size[1] / 2, at[2])
      thing.rotation.y = turn
      thing.scale.set(...size)
      thing.updateMatrix()
      mesh.current!.setMatrixAt(i, thing.matrix)
      mesh.current!.setColorAt(i, new Color(color))
    })
    mesh.current!.instanceMatrix.needsUpdate = true
    mesh.current!.instanceColor!.needsUpdate = true
  }, [mine])
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, mine.length]} castShadow={!lit} receiveShadow={!lit} frustumCulled={false}>
      <boxGeometry />
      {lit ? <meshBasicMaterial /> : <meshStandardMaterial roughness={0.75} />}
    </instancedMesh>
  )
}

function Trees() {
  return trees.map(([x, z, size]) => (
    <mesh key={`${x}${z}`} position={[x, 0.75 * size, z]} scale={size} castShadow>
      <coneGeometry args={[0.45, 1.5, 7]} />
      <meshStandardMaterial color="#35524c" flatShading roughness={0.9} />
    </mesh>
  ))
}

function Lamps() {
  return lamps.map(({ x, z }) => (
    <group key={`${x}${z}`} position={[x, 0, z]}>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.02, 0.03, 0.9, 6]} />
        <meshStandardMaterial color={colors.stone} />
      </mesh>
      <mesh position={[0, 0.92, 0]}>
        <sphereGeometry args={[0.06, 10, 8]} />
        <meshBasicMaterial color={colors.light} />
      </mesh>
      <Glow at={[0, 0.045, 0]} size={[2.5, 2.5]} color={colors.light} strength={0.42} />
    </group>
  ))
}

// The bows of Ellis Bridge.
function BridgeArches() {
  return [3.6, 5.2].flatMap((z) =>
    [-0.78, 0.78].map((x) => (
      <mesh key={`${x}${z}`} position={[x, 0.1, z]} castShadow>
        <torusGeometry args={[0.76, 0.045, 8, 28, Math.PI]} />
        <meshStandardMaterial color="#aeb9c9" />
      </mesh>
    )),
  )
}

// The contact stop: a radio mast that sends out a signal.
function RadioMast() {
  const rings = useRef<Group>(null)
  useFrame(({ clock }) => {
    rings.current!.children.forEach((ring, i) => {
      const age = (clock.elapsedTime * 0.35 + i / 3) % 1
      ring.scale.setScalar(0.2 + age * 1.1)
      ;((ring as Mesh).material as MeshBasicMaterial).opacity = (1 - age) * 0.8
    })
  })
  return (
    <group position={[5.4, 0, -6.1]}>
      <mesh castShadow position={[0, 0.2, 0]}>
        <boxGeometry args={[1.3, 0.4, 1.1]} />
        <meshStandardMaterial color={colors.dark} />
      </mesh>
      {[0, 1, 2, 3].map((leg) => (
        <group key={leg} rotation={[0, (leg * Math.PI) / 2 + Math.PI / 4, 0]}>
          <mesh castShadow position={[0.2, 1.4, 0]} rotation={[0, 0, 0.17]}>
            <cylinderGeometry args={[0.03, 0.04, 2.3, 6]} />
            <meshStandardMaterial color="#aeb9c9" />
          </mesh>
        </group>
      ))}
      {[0.8, 1.3, 1.8].map((y, i) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[0.46 - i * 0.12, 0.04, 0.46 - i * 0.12]} />
          <meshStandardMaterial color="#aeb9c9" />
        </mesh>
      ))}
      <mesh position={[0, 2.65, 0]}>
        <sphereGeometry args={[0.1, 16, 12]} />
        <meshBasicMaterial color={colors.accent} />
      </mesh>
      <group ref={rings} position={[0, 2.65, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i}>
            <torusGeometry args={[0.8, 0.018, 6, 48]} />
            <meshBasicMaterial color={colors.accent} transparent />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export function Island() {
  const shapes = useMemo(
    () => ({ left: bankShape(-1), right: bankShape(1), road: roadShape(), gate: gateShape() }),
    [],
  )
  return (
    <>
      {[shapes.left, shapes.right].map((shape, i) => (
        <mesh key={i} rotation={flat} position={[0, -1.3, 0]} receiveShadow>
          <extrudeGeometry args={[shape, { depth: 1.3, bevelEnabled: false, curveSegments: 20 }]} />
          <meshStandardMaterial attach="material-0" color={colors.ground} />
          <meshStandardMaterial attach="material-1" color={colors.side} />
        </mesh>
      ))}
      <mesh position={[0, -0.85, 0]} receiveShadow>
        <boxGeometry args={[2.62, 0.7, 14.9]} />
        <meshStandardMaterial color={colors.water} roughness={0.25} />
      </mesh>
      <mesh rotation={flat} position={[0, 0.02, 0]} receiveShadow>
        <shapeGeometry args={[shapes.road, 80]} />
        <meshStandardMaterial color={colors.road} />
      </mesh>
      <mesh position={[-3.6, 0, -6.5]} castShadow receiveShadow>
        <extrudeGeometry args={[shapes.gate, { depth: 0.8, bevelEnabled: false }]} />
        <meshStandardMaterial color={colors.stone} />
      </mesh>
      <Glow at={[-3.6, 0.03, -5.6]} size={[5, 3]} color={colors.light} strength={0.5} />
      <Glow at={[-3.35, 0.03, 1.9]} size={[4.4, 1.8]} color={colors.accent} strength={0.6} />
      <Blocks lit={false} />
      <Blocks lit />
      <Trees />
      <Lamps />
      <BridgeArches />
      <RadioMast />
    </>
  )
}
