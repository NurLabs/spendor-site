/** A small version of the app's quick add, enough to try it on the home page. All amounts are in cents. */
export type Entry = { label: string; cents: number; art: string; category: string; day: string }

const CATEGORIES: { category: string; art: string; words: string[] }[] = [
  { category: 'Eating out', art: 'noodles', words: ['coffee', 'lunch', 'dinner', 'pizza', 'ramen', 'burger', 'breakfast', 'restaurant'] },
  { category: 'Groceries', art: 'cart', words: ['groceries', 'supermarket', 'milk', 'eggs', 'bread', 'fruit'] },
  { category: 'Transport', art: 'bus', words: ['taxi', 'bus', 'train', 'uber', 'fuel', 'parking'] },
  { category: 'Fun', art: 'clapper', words: ['cinema', 'movie', 'game', 'concert'] },
  { category: 'Shopping', art: 'bag', words: ['shoes', 'shirt', 'clothes', 'jacket', 'headphones'] },
  { category: 'Subscriptions', art: 'tv', words: ['netflix', 'spotify', 'subscription'] },
]
const OTHER = { category: 'Other', art: 'package' }
const MAX_CENTS = 99_999_99

/** Reads "coffee 4.50 yesterday". Returns null while there is no amount in it. */
export function readEntry(input: string): Entry | null {
  const amount = input.match(/(?:^|\s)\$?(\d+(?:[.,]\d{1,2})?)(?=\s|$)/)
  if (!amount) return null
  const cents = Math.round(Number(amount[1].replace(',', '.')) * 100)
  if (cents === 0 || cents > MAX_CENTS) return null

  const day = /\byesterday\b/i.test(input) ? 'Yesterday' : 'Today'
  const text = input.replace(amount[0], ' ').replace(/\b(yesterday|today)\b/gi, ' ').replace(/\s+/g, ' ').trim()
  const words = text.toLowerCase().split(' ')
  const { category, art } = CATEGORIES.find((c) => c.words.some((word) => words.includes(word))) ?? OTHER
  return { label: text ? text[0].toUpperCase() + text.slice(1) : category, cents, art, category, day }
}

export const money = (cents: number) =>
  (Math.abs(cents) / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
