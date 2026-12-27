import { useState } from 'react'
import { ticket, type Step } from '../workflow'

const names = ['PLAN.md', 'EVIDENCE.md', 'events.jsonl'] as const

// The three files that every ticket leaves behind, filled in as the ticket moves.
export function TicketFiles({ steps }: { steps: Step[] }) {
  const [open, setOpen] = useState<(typeof names)[number]>('events.jsonl')
  const tested = steps.some((step) => step.stage === 'QA' && step.result === 'pass')

  const text = {
    'PLAN.md': [`# ${ticket.title}`, '', '## Acceptance checks', ...ticket.checks.map((check, i) => `${i + 1}. ${check}`), '', '## Open questions', 'None'],
    'EVIDENCE.md': ['# QA results', '', ...ticket.checks.map((check) => `- [${tested ? 'x' : ' '}] ${check}`), '', tested ? 'All checks passed.' : 'Waiting for QA.'],
    'events.jsonl': steps.map(({ stage, result }) => JSON.stringify({ step: stage, result })),
  }

  return (
    <div className="files">
      <div className="file-names" role="group" aria-label="Files for this ticket">
        {names.map((name) => (
          <button key={name} aria-pressed={open === name} onClick={() => setOpen(name)}>{name}</button>
        ))}
      </div>
      <pre tabIndex={0} aria-label={open}>{text[open].join('\n')}</pre>
    </div>
  )
}
