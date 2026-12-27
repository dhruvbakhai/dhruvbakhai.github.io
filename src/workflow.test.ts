import assert from 'node:assert/strict'
import { test } from 'node:test'
import { runTicket, stages } from './workflow.ts'

test('a clean ticket passes every stage once', () => {
  const steps = runTicket()
  assert.deepEqual(steps.map((s) => s.stage), [...stages])
})

test('a failed code review goes back to the code', () => {
  const steps = runTicket({ stage: 'Code review', times: 1, note: '' })
  const i = steps.findIndex((s) => s.result === 'fail')
  assert.equal(steps[i + 1].stage, 'Write the code')
  assert.equal(steps.at(-1)?.result, 'pass')
})

test('a failed design goes back to the design', () => {
  const steps = runTicket({ stage: 'Architecture review', times: 1, note: '' })
  const i = steps.findIndex((s) => s.result === 'fail')
  assert.equal(steps[i + 1].stage, 'Architecture')
})

test('three failures stop the run', () => {
  const steps = runTicket({ stage: 'QA', times: 3, note: '' })
  assert.equal(steps.filter((s) => s.result === 'fail').length, 3)
  assert.equal(steps.at(-1)?.result, 'stop')
})
