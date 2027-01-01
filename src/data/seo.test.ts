import assert from 'node:assert/strict'
import { test } from 'node:test'
import { structuredData } from './seo.ts'

test('home describes the app with a free offer', () => {
  const app = structuredData('/', 'Spendor')['@graph'].find((item) => (item as { '@type': string })['@type'] === 'MobileApplication') as { offers: { price: string }[] }
  assert.equal(app.offers[0].price, '0.00')
})

test('support lists every answer as plain text', () => {
  const [faq] = structuredData('/support', 'Support · Spendor')['@graph'] as { mainEntity: { acceptedAnswer: { text: string } }[] }[]
  assert.ok(faq.mainEntity.length > 5)
  assert.ok(faq.mainEntity.every(({ acceptedAnswer }) => !acceptedAnswer.text.includes('**')))
})
