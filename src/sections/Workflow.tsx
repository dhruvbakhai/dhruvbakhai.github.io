import { useEffect, useRef, useState } from 'react'
import { example, runTicket, type Stage } from '../workflow'

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const phases: { name: string; stages: Stage[] }[] = [
  { name: 'Design', stages: ['Plan', 'Architecture', 'Architecture review'] },
  { name: 'Build', stages: ['Write the code', 'Code review', 'Final architecture review'] },
  { name: 'Prove', stages: ['QA', 'Pull request text', 'A person reviews'] },
]

const steps = runTicket(example)
const lastStep = steps.length - 1

export function Workflow() {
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
    <article className="project workflow" id="workflow">
      <div className="workflow-head">
        <div>
          <h3>AI ticket-to-pull-request workflow</h3>
          <p className="summary">
            A team of AI agents takes a ticket and prepares a reviewed pull request. I helped build it with Claude at
            work, for a product that many companies share.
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
      <p className="note" data-result={step.result}><b>{step.stage}:</b> {step.note}</p>

      <ul className="rules">
        <li><b>The writer never reviews.</b> Each agent starts with fresh context and reads the real code.</li>
        <li><b>Company data stays separate.</b> QA tries to open another company’s data before anything ships.</li>
        <li><b>A person decides.</b> After three failures the agents stop, and people do every final review.</li>
      </ul>
    </article>
  )
}
