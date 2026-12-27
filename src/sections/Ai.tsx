import { useEffect, useRef, useState } from 'react'
import { aiRules } from '../content'
import { example, runTicket, ticket, type Stage } from '../workflow'
import { TicketFiles } from './TicketFiles'

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const phases: { name: string; stages: Stage[] }[] = [
  { name: 'Design', stages: ['Plan', 'Architecture', 'Architecture review'] },
  { name: 'Build', stages: ['Write the code', 'Code review', 'Final architecture review'] },
  { name: 'Prove', stages: ['QA', 'Pull request text', 'A person reviews'] },
]

const steps = runTicket(example)
const lastStep = steps.length - 1

export function Ai() {
  const [now, setNow] = useState(lastStep)
  const [playing, setPlaying] = useState(false)
  const diagram = useRef<HTMLDivElement>(null)

  // Plays once by itself, when the diagram is first seen.
  useEffect(() => {
    if (calm) return
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      watcher.disconnect()
      play()
    }, { threshold: 0.6 })
    watcher.observe(diagram.current!)
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    const failed = steps[now].result === 'fail'
    const timer = setTimeout(() => {
      if (now === lastStep) setPlaying(false)
      else setNow(now + 1)
    }, failed ? 2200 : 850)
    return () => clearTimeout(timer)
  }, [playing, now])

  function play() {
    setNow(0)
    setPlaying(true)
  }

  // The newest result of a stage so far, or nothing if the ticket has not been there yet.
  const resultOf = (stage: Stage) => steps.slice(0, now + 1).findLast((step) => step.stage === stage)?.result
  const step = steps[now]

  return (
    <section className="band night" id="ai">
      <h2>AI engineering, <span>with people in charge</span></h2>
      <article className="workflow">
        <div className="workflow-head">
          <div>
            <h3>A ticket goes in. A reviewed pull request comes out.</h3>
            <p className="summary">
              A team of AI agents that plans, writes, reviews and tests a change. I helped build it with Claude at work,
              for a product that many companies share.
            </p>
          </div>
          <button className="button" onClick={play} disabled={playing}>{playing ? 'Running' : 'Run a ticket'}</button>
        </div>

        <div className="diagram" ref={diagram}>
          {phases.map((phase) => (
            <section key={phase.name}>
              <h4>{phase.name}</h4>
              <ol>
                {phase.stages.map((stage) => (
                  <li key={stage} data-result={resultOf(stage)} data-now={stage === step.stage}>{stage}</li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <div className="run">
          <div>
            <p className="soft">Example ticket: {ticket.title}</p>
            <p className="note" data-result={step.result}><b>{step.stage}</b> {step.note}</p>
            <p>Every ticket leaves three files, so anyone can see what was planned, what was tested and what happened.</p>
          </div>
          <TicketFiles steps={steps.slice(0, now + 1)} />
        </div>
      </article>

      <ul className="rules">
        {aiRules.map((rule) => <li key={rule.name}><h3>{rule.name}</h3><p>{rule.text}</p></li>)}
      </ul>
    </section>
  )
}
