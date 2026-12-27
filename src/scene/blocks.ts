// Every box-shaped thing in the city, as plain data. They are all drawn in one go, which keeps
// the scene fast on phones.
import { pointAt, directionAt } from './road'

export const colors = {
  ink: '#0c2a1c',
  sand: '#fff0c9',
  white: '#fffaf0',
  green: '#0b7a45',
  pink: '#e62a6f',
  yellow: '#ffc91f',
  teal: '#17a39c',
  wood: '#7a3f22',
  brick: '#e8663c',
  glass: '#1d5c63',
}

export type Block = {
  at: [number, number, number] // the middle of its floor
  size: [number, number, number]
  color: string
  turn?: number
  tilt?: number
}

const block = (
  x: number, y: number, z: number,
  w: number, h: number, d: number,
  color: string, turn = 0, tilt = 0,
): Block => ({ at: [x, y, z], size: [w, h, d], color, turn, tilt })

// A narrow old-city house with wooden windows and a balcony.
function polHouse(x: number, z: number, height: number, color: string): Block[] {
  const front = z + 0.55
  const floors = Math.floor(height / 0.8)
  const parts = [
    block(x, 0, z, 0.96, height, 1.1, color),
    block(x, height, z, 1.02, 0.1, 1.16, colors.white),
    block(x, 0, front, 0.3, 0.5, 0.06, colors.wood),
  ]
  for (let floor = 1; floor < floors + 1; floor++) {
    const y = floor * 0.72
    if (y + 0.4 > height) break
    parts.push(block(x - 0.24, y, front, 0.22, 0.36, 0.06, colors.wood))
    parts.push(block(x + 0.24, y, front, 0.22, 0.36, 0.06, colors.wood))
    if (floor === 1) {
      parts.push(block(x, y - 0.1, front + 0.13, 0.9, 0.06, 0.28, colors.wood))
      parts.push(block(x, y + 0.08, front + 0.25, 0.9, 0.05, 0.04, colors.wood))
    }
  }
  return parts
}

function officeTower(x: number, z: number, size: number, floors: number, color: string): Block[] {
  const height = floors * 0.52 + 0.2
  const parts = [block(x, 0, z, size, height, size, color)]
  for (let floor = 0; floor < floors; floor++) {
    parts.push(block(x, floor * 0.52 + 0.24, z, size + 0.06, 0.26, size + 0.06, colors.glass))
    for (const side of [-0.25, 0.25]) {
      parts.push(block(x + side * size, floor * 0.52 + 0.24, z + size / 2 + 0.03, 0.09, 0.26, 0.05, color))
    }
  }
  parts.push(block(x, height, z, size * 0.4, 0.22, size * 0.4, colors.white))
  return parts
}

// The workshop where the agents work: a long shed with a saw-tooth roof.
function workshop(x: number, z: number): Block[] {
  const parts = [
    block(x, 0, z, 3, 1.05, 1.7, colors.white),
    block(x, 0, z + 0.86, 0.8, 0.72, 0.05, colors.green),
    block(x - 1, 0.32, z + 0.86, 0.6, 0.4, 0.05, colors.glass),
    block(x + 1, 0.32, z + 0.86, 0.6, 0.4, 0.05, colors.glass),
  ]
  for (const step of [-1, 0, 1]) {
    parts.push(block(x + step, 0.92, z, 1.05, 0.14, 1.76, colors.pink, 0, 0.42))
  }
  return parts
}

// A cafe with a striped awning and a big QR board, for the restaurant ordering project.
function cafe(x: number, z: number): Block[] {
  const parts = [
    block(x, 0, z, 1.5, 1.35, 2.6, colors.brick),
    block(x, 1.35, z, 1.6, 0.12, 2.7, colors.white),
    block(x + 0.77, 0.15, z, 0.05, 0.75, 1.9, colors.glass),
  ]
  for (let i = 0; i < 8; i++) {
    const color = i % 2 ? colors.white : colors.pink
    parts.push(block(x + 1.05, 0.98, z - 1.14 + i * 0.325, 0.75, 0.05, 0.325, color, 0, -0.4))
  }
  return [...parts, ...qrBoard(x + 1.05, z + 2.3)]
}

const qrRows = ['111010111', '101001101', '111010111', '000110100', '101101011', '010010110', '111011010', '101000111', '111010101']

function qrBoard(x: number, z: number): Block[] {
  const cell = 0.13
  const parts = [
    block(x, 0, z, 0.14, 0.4, 0.14, colors.ink),
    block(x, 0.35, z, 1.4, 1.4, 0.1, colors.white),
  ]
  qrRows.forEach((row, r) => {
    ;[...row].forEach((on, c) => {
      if (on === '1') {
        parts.push(block(x + (c - 4) * cell, 0.46 + (8 - r) * cell, z + 0.06, cell, cell, 0.02, colors.ink))
      }
    })
  })
  return parts
}

function gateTop(x: number, z: number): Block[] {
  const parts = [block(x, 1.9, z, 3.7, 0.14, 0.95, '#d98f3d')]
  for (let i = 0; i < 9; i++) parts.push(block(x - 1.64 + i * 0.41, 2.04, z, 0.2, 0.18, 0.9, '#f0b35e'))
  return parts
}

function roadDashes(): Block[] {
  return Array.from({ length: 34 }, (_, i) => {
    const { x, z } = pointAt(i / 34)
    const way = directionAt(i / 34)
    return block(x, 0.035, z, 0.4, 0.015, 0.06, colors.sand, Math.atan2(-way.z, way.x))
  })
}

function bridges(): Block[] {
  return [4.4, -4.4].flatMap((z) => [
    block(0, -0.25, z, 3.2, 0.24, 1.7, colors.white),
    block(0, 0, z + 0.8, 3.2, 0.16, 0.07, colors.white),
    block(0, 0, z - 0.8, 3.2, 0.16, 0.07, colors.white),
    block(0, -0.9, z, 0.3, 0.7, 1.4, colors.white),
  ])
}

export const blocks: Block[] = [
  ...roadDashes(),
  ...bridges(),
  ...officeTower(8.6, -0.4, 1.5, 7, colors.white),
  ...officeTower(8.5, 1.9, 1.3, 4, colors.pink),
  ...polHouse(1.98, -1.3, 1.9, '#f7a8bd'),
  ...polHouse(2.98, -1.3, 2.6, colors.white),
  ...polHouse(3.98, -1.3, 2.1, colors.teal),
  ...polHouse(2.4, 1, 1.5, colors.brick),
  ...polHouse(3.4, 1, 1.85, '#f7a8bd'),
  ...workshop(-3.35, 0.7),
  ...cafe(-8.5, -1.1),
  ...gateTop(-3.6, -6.1),
]

export const trees: [number, number, number][] = [
  [9, 4, 1], [7.6, 5.3, 0.8], [4.6, 6.4, 1], [2.2, 6.5, 0.8], [-2, 6.5, 0.9], [-4.4, 6.4, 1.1],
  [-7, 5.6, 0.9], [-9, 3.6, 1.1], [-9, -4.4, 1], [-6.9, -5.8, 1.1], [2.2, -6.6, 1], [8.4, -4.6, 1.1],
  [7.2, -6, 0.8], [-1.9, -1.5, 0.8], [-3.2, -2.1, 1], [4.4, 0.8, 0.8], [1.9, -3, 0.7],
]
