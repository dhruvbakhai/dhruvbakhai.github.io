import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fleetQuestions } from './content.ts'
import { whyStopped } from './readOnly.ts'

test('reading is allowed', () => {
  assert.equal(whyStopped('SELECT name FROM vehicles;'), '')
  assert.equal(whyStopped('with late as (select 1) select * from late'), '')
  assert.equal(whyStopped('select updated_at from vehicles'), '')
})

test('anything that changes data is stopped', () => {
  for (const sql of [
    'delete from vehicles',
    'WITH old AS (DELETE FROM vehicles RETURNING *) SELECT * FROM old',
    'select * into copy_of_vehicles from vehicles',
    'select 1; drop table vehicles',
    '  UPDATE vehicles SET name = 1',
    '',
  ]) assert.notEqual(whyStopped(sql), '', sql)
})

test('the examples on the page behave as described', () => {
  for (const question of fleetQuestions) assert.equal(whyStopped(question.sql) === '', question.rows.length > 0)
})
