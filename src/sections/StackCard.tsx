import { useEffect, useState } from 'react'
import { booking } from '../content'

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const last = booking.length - 1

// One booking, followed from the button to the database and back. Plays once, then waits for a click.
export function StackCard() {
  const [now, setNow] = useState(0)
  const [playing, setPlaying] = useState(!calm)

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (now === last) setPlaying(false)
      else setNow(now + 1)
    }, 2600)
    return () => clearTimeout(timer)
  }, [playing, now])

  function choose(step: number) {
    setPlaying(false)
    setNow(step)
  }
  function playAgain() {
    setNow(0)
    setPlaying(true)
  }

  const step = booking[now]

  return (
    <div className="stack-card">
      <h2>One booking, through the whole stack</h2>
      <div className="track">
        <i style={{ transform: `scaleX(${now / last})` }} />
        <ol>
          {booking.map(({ layer }, i) => (
            <li key={layer}>
              <button aria-pressed={i === now} data-done={i <= now} onClick={() => choose(i)}>{layer}</button>
            </li>
          ))}
        </ol>
      </div>
      <pre key={now} tabIndex={0} aria-label={`${step.layer} code`}>{step.code}</pre>
      <p>{step.note}</p>
      <div className="stack-end">
        <span>{step.tool}</span>
        <button onClick={playAgain} disabled={playing}>{playing ? 'Playing' : 'Play again'}</button>
      </div>
    </div>
  )
}
