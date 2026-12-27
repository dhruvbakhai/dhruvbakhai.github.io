// Every box-shaped thing in the city, as plain data. They are drawn in two goes, solid and lit,
// which keeps the scene fast on phones.
import { directionAt, pointAt } from './road'

export const colors = {
  ground: '#2a303a',
  side: '#151920',
  road: '#13161b',
  water: '#1d4468',
  stone: '#5b6472',
  dark: '#3a424f',
  roof: '#4a5361',
  light: '#ffdfae', // lit windows
  accent: '#7ea6ff',
  white: '#eef2f8',
}

export type Block = {
  at: [number, number, number] // the middle of its floor
  size: [number, number, number]
  color: string
  turn?: number
  lit?: boolean
}

const block = (
  x: number, y: number, z: number,
  w: number, h: number, d: number,
  color: string, more: Partial<Block> = {},
): Block => ({ at: [x, y, z], size: [w, h, d], color, ...more })

// Looks random, but gives the same answer every time, so the city is always the same.
const chance = (seed: number) => {
  const n = Math.sin(seed * 127.1) * 43758.5
  return n - Math.floor(n)
}

const storey = 0.34

function tower(x: number, z: number, w: number, d: number, floors: number, color = colors.dark): Block[] {
  const height = floors * storey + 0.25
  const parts = [
    block(x, 0, z, w, height, d, color),
    block(x, height, z, w * 0.94, 0.06, d * 0.94, colors.roof),
    block(x + w * 0.15, height, z - d * 0.1, w * 0.35, 0.22, d * 0.35, colors.roof),
  ]
  const across = Math.round(w / 0.27)
  const deep = Math.round(d / 0.27)

  for (let floor = 0; floor < floors; floor++) {
    const y = 0.2 + floor * storey
    for (let i = 0; i < across; i++) {
      const lit = chance(x * 7 + z * 13 + floor * 3.7 + i * 1.3) > 0.45
      const wx = x - w / 2 + ((i + 0.5) * w) / across
      parts.push(block(wx, y, z + d / 2, 0.15, 0.18, 0.02, lit ? colors.light : colors.side, { lit }))
    }
    // Only the side that faces the middle of the city can be seen.
    for (let i = 0; i < deep; i++) {
      const lit = chance(x * 5 + z * 17 + floor * 2.9 + i * 2.1) > 0.55
      const wz = z - d / 2 + ((i + 0.5) * d) / deep
      parts.push(block(x - (Math.sign(x) * w) / 2, y, wz, 0.02, 0.18, 0.15, lit ? colors.light : colors.side, { lit }))
    }
  }
  return parts
}

// The AI workflow: a data centre with rows of server lights.
function dataCentre(x: number, z: number): Block[] {
  const parts = [
    block(x, 0, z, 3, 0.95, 1.7, colors.dark),
    block(x, 0.95, z, 3.1, 0.07, 1.8, colors.roof),
  ]
  for (const step of [-0.95, 0, 0.95]) {
    parts.push(block(x + step, 1.02, z, 0.62, 0.2, 0.62, colors.stone))
    parts.push(block(x + step, 1.22, z, 0.4, 0.03, 0.4, colors.side))
  }
  for (let i = 0; i < 9; i++) {
    parts.push(block(x - 1.28 + i * 0.32, 0.14, z + 0.86, 0.2, 0.68, 0.03, colors.side))
    for (let row = 0; row < 4; row++) {
      const color = chance(i * 3.1 + row * 7.7) > 0.3 ? colors.accent : colors.white
      parts.push(block(x - 1.28 + i * 0.32, 0.22 + row * 0.15, z + 0.88, 0.13, 0.035, 0.02, color, { lit: true }))
    }
  }
  return parts
}

const qrRows = ['111010111', '101001101', '111010111', '000110100', '101101011', '010010110', '111011010', '101000111', '111010101']

// The projects stop: a studio with a lit QR code, for the restaurant ordering project.
function studio(x: number, z: number): Block[] {
  const [signX, signZ, cell] = [x + 1.1, z + 2.2, 0.12]
  const parts = [
    ...tower(x, z, 1.5, 2.4, 4),
    block(signX, 0, signZ, 0.1, 0.4, 0.1, colors.stone),
    block(signX, 0.36, signZ, 1.3, 1.3, 0.1, colors.white, { lit: true }),
  ]
  qrRows.forEach((row, r) => {
    ;[...row].forEach((on, c) => {
      if (on === '1') {
        parts.push(block(signX + (c - 4) * cell, 0.47 + (8 - r) * cell, signZ + 0.06, cell, cell, 0.02, colors.side))
      }
    })
  })
  return parts
}

function gateTop(x: number, z: number): Block[] {
  const parts = [block(x, 1.9, z, 3.7, 0.14, 0.95, colors.roof)]
  for (let i = 0; i < 9; i++) parts.push(block(x - 1.64 + i * 0.41, 2.04, z, 0.2, 0.18, 0.9, colors.stone))
  return parts
}

function roadDashes(): Block[] {
  return Array.from({ length: 34 }, (_, i) => {
    const { x, z } = pointAt(i / 34)
    const way = directionAt(i / 34)
    return block(x, 0.03, z, 0.4, 0.01, 0.045, '#7d8796', { turn: Math.atan2(-way.z, way.x), lit: true })
  })
}

function bridges(): Block[] {
  return [4.4, -4.4].flatMap((z) => [
    block(0, -0.25, z, 3.2, 0.24, 1.7, colors.stone),
    block(0, 0, z + 0.8, 3.2, 0.16, 0.07, colors.stone),
    block(0, 0, z - 0.8, 3.2, 0.16, 0.07, colors.stone),
    block(0, -0.9, z, 0.3, 0.7, 1.4, colors.stone),
  ])
}

export const blocks: Block[] = [
  ...roadDashes(),
  ...bridges(),
  ...tower(8.7, -1.2, 1.5, 1.5, 12),
  ...tower(8.5, 0.9, 1.3, 1.3, 8, '#465061'),
  ...tower(8.9, 2.7, 1.2, 1.2, 5),
  ...tower(2.1, -1.5, 0.95, 1.1, 6),
  ...tower(3.25, -1.6, 1.05, 1.1, 9, '#465061'),
  ...tower(4.35, -1.3, 0.85, 1, 5),
  ...tower(2.4, 0.9, 1, 1, 4, '#465061'),
  ...tower(3.7, 1, 1.1, 0.95, 5),
  ...tower(-2.4, -1.9, 1, 0.9, 5),
  ...tower(-3.7, -1.9, 1.1, 0.9, 7, '#465061'),
  ...tower(-8.7, -4.3, 1.2, 1.2, 6, '#465061'),
  ...tower(-6.9, -6.2, 1.1, 1, 4),
  ...tower(8.3, -4.7, 1.2, 1.2, 6),
  ...tower(2.4, -6.3, 1, 1, 4, '#465061'),
  ...dataCentre(-3.35, 0.7),
  ...studio(-8.6, -1.1),
  ...gateTop(-3.6, -6.1),
]

export const trees: [number, number, number][] = [
  [9, 4.8, 0.8], [7.6, 5.7, 0.7], [4.6, 6.5, 0.8], [2.2, 6.5, 0.7], [-2, 6.5, 0.75], [-4.4, 6.5, 0.85],
  [-7, 5.8, 0.75], [-9, 4.1, 0.85], [-8.2, 2.9, 0.6], [6.9, -6.3, 0.75], [-1.8, 1.6, 0.55], [4.6, 0, 0.5],
]

// Street lamps stand along the outside of the road.
export const lamps = Array.from({ length: 16 }, (_, i) => {
  const angle = ((i + 0.5) / 16) * Math.PI * 2
  return { x: 7.05 * Math.cos(angle), z: 5.25 * Math.sin(angle) }
}).filter(({ x }) => Math.abs(x) > 1.6)
