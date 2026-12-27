// The rules of the ticket-to-PR workflow, made small enough to run on this page.

export const stages = [
  'Plan',
  'Architecture',
  'Architecture review',
  'Write the code',
  'Code review',
  'Final architecture review',
  'QA',
  'Pull request text',
  'A person reviews',
] as const

export type Stage = (typeof stages)[number]
export type Result = 'pass' | 'fail' | 'stop'
export type Step = { stage: Stage; result: Result; note: string }
export type Failure = { stage: Stage; times: number; note: string }

const maxFailures = 3
const lastStage = stages.length - 1

const passNotes: Record<Stage, string> = {
  'Plan': 'Turned the ticket into steps and checks.',
  'Architecture': 'Chose where the change belongs.',
  'Architecture review': 'A fresh agent agrees with the design.',
  'Write the code': 'Change written, handed over.',
  'Code review': 'The company check is in the code.',
  'Final architecture review': 'The code matches the design.',
  'QA': 'Every acceptance check passed.',
  'Pull request text': 'Written, with the evidence attached.',
  'A person reviews': 'Ready for the final decision.',
}

// A failed design goes back to the design. Any other failure goes back to the code.
function goBackTo(stage: Stage): Stage {
  return stage === 'Architecture review' ? 'Architecture' : 'Write the code'
}

export function runTicket(failure?: Failure): Step[] {
  const steps: Step[] = []
  let failed = 0
  let i = 0

  while (i <= lastStage) {
    const stage = stages[i]

    if (failure && stage === failure.stage && failed < failure.times) {
      failed++
      steps.push({ stage, result: 'fail', note: failure.note })
      if (failed === maxFailures) {
        steps.push({
          stage: 'A person reviews',
          result: 'stop',
          note: 'Failed 3 times. The agents stop and a person takes over.',
        })
        return steps
      }
      i = stages.indexOf(goBackTo(stage))
      continue
    }

    steps.push({ stage, result: 'pass', note: passNotes[stage] })
    i++
  }
  return steps
}

// The example on the page: the first review finds a missing check and sends the code back.
export const example: Failure = {
  stage: 'Code review',
  times: 1,
  note: 'One company could read another’s data. Back to the code.',
}

export const ticket = {
  title: 'Download an invoice as a PDF',
  checks: [
    'A user can download their own company’s invoice.',
    'Another company’s invoice is refused.',
    'The mobile app opens the same file.',
  ],
}
