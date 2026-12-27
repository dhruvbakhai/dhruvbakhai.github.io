// The ring road is an oval. "t" goes from 0 to 1 once around it, clockwise from the right side.
export const road = { x: 6.2, z: 4.4, width: 1.25 }

export function pointAt(t: number) {
  const angle = t * Math.PI * 2
  return { x: road.x * Math.cos(angle), z: road.z * Math.sin(angle) }
}

// Which way the road runs at t, and how long one full unit of t is there.
export function directionAt(t: number) {
  const angle = t * Math.PI * 2
  const dx = -road.x * Math.sin(angle)
  const dz = road.z * Math.cos(angle)
  const length = Math.hypot(dx, dz)
  return { x: dx / length, z: dz / length, unitsPerT: length * Math.PI * 2 }
}

export const wrap = (t: number) => ((t % 1) + 1) % 1

// The shorter way around from one place to another, from -0.5 to 0.5.
export const shortestWay = (from: number, to: number) => wrap(to - from + 0.5) - 0.5
