import type { PointerEvent, ReactNode } from 'react'
import { layers } from '../content'
import { usePause } from '../usePause'

// What is drawn on each plate. Every plate is a flat 150 by 150 square that the SVG tilts.
const drawings: ReactNode[] = [
  // A screen with a menu and cards
  <>
    <rect x="18" y="18" width="114" height="16" rx="4" />
    <rect x="18" y="44" width="30" height="88" rx="4" />
    <rect x="58" y="44" width="74" height="40" rx="4" />
    <rect x="58" y="94" width="32" height="38" rx="4" />
    <rect x="100" y="94" width="32" height="38" rx="4" />
  </>,
  // A small network
  <>
    <path d="M30 40 75 28 120 48M30 40 48 92 104 100 120 48M75 28 48 92M75 28 104 100M48 92 76 126 104 100" fill="none" />
    {[[30, 40], [75, 28], [120, 48], [48, 92], [104, 100], [76, 126]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" />)}
  </>,
  // Requests going both ways
  <path d="M24 42H118M106 30 118 42 106 54M126 75H32M44 63 32 75 44 87M24 108H118M106 96 118 108 106 120" fill="none" />,
  // Rows of a table
  <>
    {[22, 50, 78, 106].map((y) => (
      <g key={y}><rect x="20" y={y} width="28" height="20" rx="3" /><rect x="56" y={y} width="74" height="20" rx="3" /></g>
    ))}
  </>,
]

export function StackCard() {
  const cardRef = usePause<HTMLDivElement>()

  // The card turns a little towards the mouse.
  function turn(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--turn-y', `${((event.clientX - box.left) / box.width - 0.5) * 9}deg`)
    event.currentTarget.style.setProperty('--turn-x', `${(0.5 - (event.clientY - box.top) / box.height) * 7}deg`)
  }

  function turnBack() {
    cardRef.current!.style.setProperty('--turn-x', '0deg')
    cardRef.current!.style.setProperty('--turn-y', '0deg')
  }

  return (
    <div className="stack-card" ref={cardRef} onPointerMove={turn} onPointerLeave={turnBack}>
      <h2>What I work on, layer by layer</h2>
      <ul>
        {layers.map((layer, i) => (
          <li key={layer.name}>
            <svg viewBox="-131 -2 262 168" aria-hidden="true">
              <path className="side" d="M-130 75 0 150 130 75V89L0 164-130 89Z" />
              <g transform="matrix(0.866 0.5 -0.866 0.5 0 0)">
                <rect className="top" width="150" height="150" />
                <g className="drawing">{drawings[i]}</g>
              </g>
            </svg>
            <p><b>{layer.name}</b> {layer.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
