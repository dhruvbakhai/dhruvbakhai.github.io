import { useEffect, useState } from 'react'
import { runTicket, stages, tickets } from '../workflow'

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Workflow() {
  const [picked, setPicked] = useState(0)
  const steps = runTicket(tickets[picked].failure)
  const [shown, setShown] = useState(steps.length)

  useEffect(() => {
    if (shown >= steps.length) return
    const timer = setTimeout(() => setShown(shown + 1), 480)
    return () => clearTimeout(timer)
  }, [shown, steps.length])

  function run(index: number) {
    setPicked(index)
    setShown(calm ? runTicket(tickets[index].failure).length : 1)
  }

  const visible = steps.slice(0, shown)
  const now = visible[visible.length - 1]
  // Where a step sits on the chart, in percent.
  const x = (i: number) => ((i + 0.5) / steps.length) * 100
  const y = (stage: string) => ((stages.indexOf(stage as (typeof stages)[number]) + 0.5) / stages.length) * 100

  return (
    <section className="band workflow" id="workflow">
      <h2>The agent that writes the code never reviews it</h2>
      <p className="lead">
        I helped build a ticket-to-pull-request workflow with Claude for an app that many companies share. Each agent
        starts fresh and reads the real code, so it has no reason to be kind. Pick a ticket and watch where it goes.
      </p>

      <div className="tickets" role="group" aria-label="Pick a ticket">
        {tickets.map((ticket, i) => (
          <button key={ticket.name} aria-pressed={i === picked} onClick={() => run(i)}>{ticket.name}</button>
        ))}
      </div>

      <div className="route">
        <ol>
          {stages.map((stage) => <li key={stage} data-now={stage === now.stage}>{stage}</li>)}
        </ol>
        <div className="map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline points={visible.map((step, i) => `${x(i)},${y(step.stage)}`).join(' ')} />
          </svg>
          {visible.map((step, i) => (
            <i key={i} data-result={step.result} data-now={i === visible.length - 1} style={{ left: `${x(i)}%`, top: `${y(step.stage)}%` }} />
          ))}
        </div>
      </div>

      <p className="verdict" data-result={now.result} aria-live="polite">
        <b>{now.stage}</b>
        <span>{now.note}</span>
      </p>
      <p className="small">
        A small simulation of the real rules. The original is a set of prompts and scripts that runs inside the
        development process.
      </p>
    </section>
  )
}
