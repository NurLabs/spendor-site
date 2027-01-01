import assert from 'node:assert/strict'
import { test } from 'node:test'
import { dollars, FEATURES, includes, PLANS, yearlySaving } from './plans.ts'

test('prices read as dollars, and yearly saves what the app says', () => {
  assert.deepEqual(PLANS.map(({ price }) => dollars(price.monthly)), ['$0', '$1.99', '$4.99'])
  assert.deepEqual(PLANS.map(({ price }) => yearlySaving(price)), [0, 16, 49])
})

test('each plan has everything of the one before it', () => {
  for (const { from } of FEATURES) assert.ok(includes('ultra', from))
  assert.equal(includes('free', 'pro'), false)
  assert.ok(FEATURES.filter(({ from }) => from === 'free').every(({ from }) => includes('pro', from)))
})
