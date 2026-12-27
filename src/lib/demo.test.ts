import assert from 'node:assert/strict'
import { test } from 'node:test'
import { money, readEntry } from './demo.ts'

test('reads the amount, day and category from a sentence', () => {
  assert.deepEqual(readEntry('coffee 4.50 yesterday'), {
    label: 'Coffee', cents: 450, art: 'noodles', category: 'Eating out', day: 'Yesterday',
  })
  assert.deepEqual(readEntry('$12 taxi home'), {
    label: 'Taxi home', cents: 1200, art: 'bus', category: 'Transport', day: 'Today',
  })
  assert.equal(readEntry('birthday cake 20,5')?.cents, 2050)
  assert.equal(readEntry('30')?.label, 'Other')
})

test('needs a sensible amount', () => {
  for (const input of ['', 'coffee', 'coffee 0', 'house 900000', 'route66']) assert.equal(readEntry(input), null)
})

test('formats money without a sign', () => {
  assert.equal(money(-136282), '$1,362.82')
})
