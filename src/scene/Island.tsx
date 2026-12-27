import { useFrame } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef } from 'react'
import { type BufferGeometry, Color, type Group, type InstancedMesh, Object3D, Path, Shape } from 'three'
import { blocks, colors, trees } from './blocks'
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

// A sandstone gate with three arches, after the Teen Darwaza in the old city.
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

function Blocks() {
  const mesh = useRef<InstancedMesh>(null)
  useLayoutEffect(() => {
    const thing = new Object3D()
    blocks.forEach(({ at, size, color, turn = 0, tilt = 0 }, i) => {
      thing.position.set(at[0], at[1] + size[1] / 2, at[2])
      thing.rotation.set(0, turn, tilt)
      thing.scale.set(...size)
      thing.updateMatrix()
      mesh.current!.setMatrixAt(i, thing.matrix)
      mesh.current!.setColorAt(i, new Color(color))
    })
    mesh.current!.instanceMatrix.needsUpdate = true
    mesh.current!.instanceColor!.needsUpdate = true
  }, [])
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, blocks.length]} castShadow receiveShadow frustumCulled={false}>
      <boxGeometry />
      <meshStandardMaterial roughness={0.8} />
    </instancedMesh>
  )
}

function Trees() {
  const leaves = useRef<InstancedMesh<BufferGeometry>>(null)
  const trunks = useRef<InstancedMesh<BufferGeometry>>(null)
  useLayoutEffect(() => {
    const thing = new Object3D()
    trees.forEach(([x, z, size], i) => {
      thing.position.set(x, 0.3 * size, z)
      thing.scale.setScalar(size)
      thing.updateMatrix()
      trunks.current!.setMatrixAt(i, thing.matrix)
      thing.position.y = 1.05 * size
      thing.rotation.y = i
      thing.updateMatrix()
      leaves.current!.setMatrixAt(i, thing.matrix)
      thing.rotation.y = 0
      leaves.current!.setColorAt(i, new Color(i % 3 ? '#1f9a58' : '#7cb83a'))
    })
    trunks.current!.instanceMatrix.needsUpdate = true
    leaves.current!.instanceMatrix.needsUpdate = true
  }, [])
  return (
    <>
      <instancedMesh ref={trunks} args={[undefined, undefined, trees.length]} castShadow frustumCulled={false}>
        <cylinderGeometry args={[0.07, 0.1, 0.7, 8]} />
        <meshStandardMaterial color={colors.wood} />
      </instancedMesh>
      <instancedMesh ref={leaves} args={[undefined, undefined, trees.length]} castShadow receiveShadow frustumCulled={false}>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial flatShading roughness={0.9} />
      </instancedMesh>
    </>
  )
}

// The steel bows of Ellis Bridge.
function BridgeArches() {
  return [3.6, 5.2].flatMap((z) =>
    [-0.78, 0.78].map((x) => (
      <mesh key={`${x}${z}`} position={[x, 0.1, z]} scale={[1, 1.05, 1]} castShadow>
        <torusGeometry args={[0.76, 0.055, 8, 28, Math.PI]} />
        <meshStandardMaterial color={colors.pink} />
      </mesh>
    )),
  )
}

function PostBox() {
  return (
    <group position={[5.6, 0, -6.1]}>
      <mesh castShadow position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.3, 28]} />
        <meshStandardMaterial color={colors.ink} />
      </mesh>
      <mesh castShadow position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.52, 0.52, 1.7, 28]} />
        <meshStandardMaterial color="#e0262b" roughness={0.45} />
      </mesh>
      <mesh castShadow position={[0, 1.95, 0]} scale={[1, 0.5, 1]}>
        <sphereGeometry args={[0.64, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#e0262b" roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.6, 0.5]}>
        <boxGeometry args={[0.55, 0.1, 0.1]} />
        <meshStandardMaterial color={colors.ink} />
      </mesh>
      <mesh position={[0, 1.05, 0.5]}>
        <boxGeometry args={[0.45, 0.5, 0.06]} />
        <meshStandardMaterial color={colors.white} />
      </mesh>
    </group>
  )
}

function WorkshopGear() {
  const gear = useRef<Group>(null)
  useFrame((_, delta) => (gear.current!.rotation.z += Math.min(delta, 0.1) * 0.5))
  return (
    <group ref={gear} position={[-3.35, 2.15, 0.7]}>
      <mesh castShadow>
        <torusGeometry args={[0.4, 0.15, 10, 28]} />
        <meshStandardMaterial color={colors.green} />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} castShadow rotation={[0, 0, (i * Math.PI) / 4]}>
          <boxGeometry args={[1.32, 0.17, 0.2]} />
          <meshStandardMaterial color={colors.green} />
        </mesh>
      )).slice(0, 4)}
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
          <meshStandardMaterial attach="material-0" color={colors.sand} />
          <meshStandardMaterial attach="material-1" color="#ea9a1a" />
        </mesh>
      ))}
      <mesh position={[0, -0.85, 0]} receiveShadow>
        <boxGeometry args={[2.62, 0.7, 14.9]} />
        <meshStandardMaterial color={colors.teal} roughness={0.35} />
      </mesh>
      <mesh rotation={flat} position={[0, 0.02, 0]} receiveShadow>
        <shapeGeometry args={[shapes.road, 80]} />
        <meshStandardMaterial color="#29473a" />
      </mesh>
      <mesh position={[-3.6, 0, -6.5]} castShadow receiveShadow>
        <extrudeGeometry args={[shapes.gate, { depth: 0.8, bevelEnabled: false }]} />
        <meshStandardMaterial color="#f0b35e" />
      </mesh>
      <Blocks />
      <Trees />
      <BridgeArches />
      <PostBox />
      <WorkshopGear />
    </>
  )
}
