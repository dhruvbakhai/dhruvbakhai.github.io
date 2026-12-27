import { useEffect, useState } from 'react'
import { type Result, runTicket, tickets } from '../workflow'

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const resultNames: Record<Result, string> = { pass: 'Passed', fail: 'Sent back', stop: 'Stopped' }

export function Workflow() {
  const [picked, setPicked] = useState(0)
  const steps = runTicket(tickets[picked].failure)
  const [shown, setShown] = useState(steps.length)

  useEffect(() => {
    if (shown >= steps.length) return
    const timer = setTimeout(() => setShown(shown + 1), 260)
    return () => clearTimeout(timer)
  }, [shown, steps.length])

  function run(index: number) {
    setPicked(index)
    setShown(calm ? runTicket(tickets[index].failure).length : 1)
  }

  return (
    <section className="band split" id="workflow">
      <div>
        <h2>AI workflow</h2>
        <p className="summary">
          I helped build a workflow with Claude that takes a ticket and prepares a reviewed pull request, for a product
          that many companies share.
        </p>
        <dl className="rules">
          <div>
            <dt>The writer never reviews</dt>
            <dd>Every agent starts with fresh context and reads the real code.</dd>
          </div>
          <div>
            <dt>Company data stays separate</dt>
            <dd>Reviewers look for the check in the code. QA then tries to open another company’s data.</dd>
          </div>
          <div>
            <dt>People decide</dt>
            <dd>After three failures the agents stop. A person always does the final review.</dd>
          </div>
        </dl>
      </div>

      <div className="run">
        <div className="run-tabs" role="group" aria-label="Pick an example">
          {tickets.map((ticket, i) => (
            <button key={ticket.name} aria-pressed={i === picked} onClick={() => run(i)}>{ticket.name}</button>
          ))}
        </div>
        <ol>
          {steps.map((step, i) => (
            <li key={i} data-result={step.result} data-shown={i < shown}>
              <span>{step.stage}</span>
              <b>{resultNames[step.result]}</b>
              {step.result !== 'pass' && <p>{step.note}</p>}
            </li>
          ))}
        </ol>
        <p className="soft">A simulation of the workflow’s rules, not a recording of a real ticket.</p>
      </div>
    </section>
  )
}
