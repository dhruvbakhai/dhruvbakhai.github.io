import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { type RefObject, useEffect, useRef, useState } from 'react'
import { type Group, MathUtils, type PerspectiveCamera, Vector3 } from 'three'
import { type StopId, stops } from '../content'
import { Island } from './Island'
import { Kites } from './Kites'
import { Rickshaw } from './Rickshaw'
import { directionAt, pointAt, shortestWay, wrap } from './road'

// What the driver wants. It changes many times a second, so it lives in a ref and not in state.
export type Drive = {
  t: number
  speed: number
  held: -1 | 0 | 1 // which way a button or key is pressed
  goal: number | null // a stop to drive to
  cruising: boolean // drives by itself until the visitor takes over
}

type Props = { drive: RefObject<Drive>; active: StopId; onStop: (id: StopId) => void; onGo: (id: StopId) => void }

const topSpeed = 5
const cruiseSpeed = -1.1
const lane = 0.27

function wantedSpeed(drive: Drive) {
  if (drive.held) return drive.held * topSpeed
  if (drive.goal !== null) {
    const left = shortestWay(drive.t, drive.goal) * directionAt(drive.t).unitsPerT
    if (Math.abs(left) < 0.08) {
      drive.goal = null
      return 0
    }
    // Slow down close to the stop.
    return Math.sign(left) * Math.min(topSpeed * 1.4, 0.5 + Math.abs(left) * 1.8)
  }
  return drive.cruising ? cruiseSpeed : 0
}

function DrivenRickshaw({ drive, active, onStop }: Pick<Props, 'drive' | 'active' | 'onStop'>) {
  const car = useRef<Group>(null)
  const facing = useRef(-1)

  useFrame((_, delta) => {
    const d = drive.current
    const seconds = Math.min(delta, 0.05)
    d.speed = MathUtils.damp(d.speed, wantedSpeed(d), 6, seconds)
    d.t = wrap(d.t + (d.speed * seconds) / directionAt(d.t).unitsPerT)

    if (Math.abs(d.speed) > 0.2) facing.current = MathUtils.damp(facing.current, Math.sign(d.speed), 7, seconds)
    const place = pointAt(d.t)
    const way = directionAt(d.t)
    // Traffic in India keeps left. Turning around also changes the lane.
    car.current!.position.set(place.x + way.z * lane * facing.current, 0.03, place.z - way.x * lane * facing.current)
    car.current!.rotation.y = Math.atan2(-way.z, way.x) + ((1 - facing.current) * Math.PI) / 2

    const near = stops.find((stop) => Math.abs(shortestWay(d.t, stop.at)) < 0.035)
    if (near && near.id !== active) onStop(near.id)
  })

  return (
    <group ref={car}>
      <Rickshaw />
    </group>
  )
}

// Shows the whole island on wide screens. On narrow ones it comes closer and follows the rickshaw.
function Camera({ drive }: Pick<Props, 'drive'>) {
  const size = useThree((state) => state.size)
  const look = useRef({ x: 0, z: 0, sway: 0 })
  const first = useRef(true)

  useFrame(({ camera, pointer }, delta) => {
    const cam = camera as PerspectiveCamera
    const aspect = size.width / size.height
    const narrow = MathUtils.clamp((1.35 - aspect) / 0.8, 0, 1)
    const widthToShow = MathUtils.lerp(24.5, 11.5, narrow)
    const slope = Math.tan(MathUtils.degToRad(cam.fov / 2))
    const heightToShow = Math.max(widthToShow / aspect, MathUtils.lerp(19, 14, narrow))
    const distance = heightToShow / (2 * slope)

    const place = pointAt(drive.current.t)
    const follow = MathUtils.lerp(0.06, 0.72, narrow)
    const speed = first.current ? 1000 : 3
    first.current = false
    look.current.x = MathUtils.damp(look.current.x, place.x * follow, speed, Math.min(delta, 0.05))
    look.current.z = MathUtils.damp(look.current.z, place.z * follow * 0.5, speed, Math.min(delta, 0.05))
    look.current.sway = MathUtils.damp(look.current.sway, pointer.x * 0.12, 3, Math.min(delta, 0.05))

    const { x, z, sway } = look.current
    const tilt = 0.6
    cam.position.set(
      x + Math.sin(sway) * Math.cos(tilt) * distance,
      Math.sin(tilt) * distance,
      z + Math.cos(sway) * Math.cos(tilt) * distance,
    )
    cam.lookAt(x, 0, z)
    // Pushes the island down, so the words have clear sky above it.
    const down = MathUtils.lerp(0.15, 0.17, narrow)
    cam.setViewOffset(size.width, size.height, 0, -size.height * down, size.width, size.height)
  })
  return null
}

const signPlaces: Record<StopId, Vector3> = {
  work: new Vector3(8.5, 4.7, 0.6),
  workflow: new Vector3(-3.35, 3.2, 0.7),
  projects: new Vector3(-8.5, 2.3, -1),
  about: new Vector3(-3.6, 3.1, -6.1),
  contact: new Vector3(5.6, 3.1, -6.1),
}

// Keeps each sign above its building, and hides the signs that don't fit on the screen.
function MoveSigns({ signs }: { signs: RefObject<HTMLDivElement | null> }) {
  useFrame(({ camera, size }) => {
    camera.updateMatrixWorld()
    for (const sign of signs.current!.children as HTMLCollectionOf<HTMLElement>) {
      const { x, y } = signPlaces[sign.dataset.stop as StopId].clone().project(camera)
      const left = ((x + 1) / 2) * size.width
      const room = Math.min(left, size.width - left) - sign.offsetWidth / 2
      const top = ((1 - y) / 2) * size.height
      sign.style.transform = `translate(${left}px, ${top}px) translate(-50%, -50%)`
      sign.style.visibility = room < 0 ? 'hidden' : 'visible'
    }
  })
  return null
}

// Stops drawing when the city is scrolled away, to save battery.
function useOnScreen(ref: RefObject<HTMLElement | null>) {
  const [onScreen, setOnScreen] = useState(true)
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    watcher.observe(ref.current!)
    return () => watcher.disconnect()
  }, [ref])
  return onScreen
}

export default function City({ drive, active, onStop, onGo }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const signs = useRef<HTMLDivElement>(null)
  const onScreen = useOnScreen(box)

  return (
    <div className="city" ref={box}>
      <Canvas
        flat
        shadows="percentage"
        dpr={[1, 1.75]}
        frameloop={onScreen ? 'always' : 'never'}
        camera={{ fov: 26, near: 1, far: 260 }}
      >
        <hemisphereLight args={['#fff8e6', '#f0b04a', 1.9]} />
        <directionalLight
          castShadow
          position={[-9, 15, 8]}
          intensity={2.1}
          shadow-mapSize={[2048, 2048]}
          shadow-normalBias={0.04}
          shadow-camera-left={-13}
          shadow-camera-right={13}
          shadow-camera-top={12}
          shadow-camera-bottom={-12}
        />
        <Island />
        <Kites />
        <DrivenRickshaw drive={drive} active={active} onStop={onStop} />
        <Camera drive={drive} />
        <MoveSigns signs={signs} />
      </Canvas>
      <div className="signs" ref={signs}>
        {stops.map((stop) => (
          <button
            key={stop.id}
            data-stop={stop.id}
            className="sign"
            aria-pressed={stop.id === active}
            onClick={() => onGo(stop.id)}
          >
            {stop.name}
          </button>
        ))}
      </div>
    </div>
  )
}
