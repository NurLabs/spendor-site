/** The same plans, prices and features as src/lib/plans.ts in the app. Keep both in step. */
export type PlanId = 'free' | 'pro' | 'ultra'
export type Billing = 'monthly' | 'yearly'

export type Plan = { id: PlanId; name: string; promise: string; price: Record<Billing, number>; highlights: string[] }

export const PLANS: Plan[] = [
  {
    id: 'free', name: 'Free', promise: 'Know what you can still spend', price: { monthly: 0, yearly: 0 },
    highlights: ['Unlimited entries', 'Left to spend, day by day', 'Recaps of your week, month, quarter and year', 'Backup and restore'],
  },
  {
    id: 'pro', name: 'Pro', promise: 'Stay in control', price: { monthly: 199, yearly: 1999 },
    highlights: ['20 categories, limits and goals', 'App lock and encrypted backups', 'Renewal reminders and themes', 'Compare with the last month, quarter and year'],
  },
  {
    id: 'ultra', name: 'Ultra', promise: 'Everything Spendor can do', price: { monthly: 499, yearly: 2999 },
    highlights: ['Forecast of the day your budget runs out', 'Full history and your year on one page', 'PDF reports and app icons', 'Unlimited categories, limits and goals'],
  },
]

const RANK: PlanId[] = ['free', 'pro', 'ultra']
export const includes = (plan: PlanId, from: PlanId) => RANK.indexOf(plan) >= RANK.indexOf(from)

export const FEATURES: { label: string; from: PlanId; amounts?: Record<PlanId, string> }[] = [
  { label: 'Unlimited entries and quick add', from: 'free' },
  { label: 'What is left to spend, day by day', from: 'free' },
  { label: 'Repeating bills and income', from: 'free' },
  { label: 'Categories of your own', from: 'free', amounts: { free: '5', pro: '20', ultra: '∞' } },
  { label: 'Category limits and savings goals', from: 'free', amounts: { free: '5', pro: '20', ultra: '∞' } },
  { label: 'This month’s insights', from: 'free' },
  { label: 'Recaps of your week, month, quarter and year', from: 'free' },
  { label: 'Daily reminder at a time you pick', from: 'free' },
  { label: 'Dark mode', from: 'free' },
  { label: 'Backup and restore', from: 'free' },
  { label: 'App lock', from: 'pro' },
  { label: 'Encrypted backups', from: 'pro' },
  { label: 'Eight colour themes', from: 'pro' },
  { label: 'Renewal reminders and calendar', from: 'pro' },
  { label: 'A reminder that keeps asking', from: 'pro' },
  { label: 'Month, quarter and year against the last one', from: 'pro' },
  { label: 'Recaps of every quarter', from: 'pro' },
  { label: 'Budget widget for your home screen', from: 'pro' },
  { label: 'CSV export', from: 'pro' },
  { label: 'Forecast of the day your budget runs out', from: 'ultra' },
  { label: 'Your full year on one page', from: 'ultra' },
  { label: 'Full history, and recaps of past years', from: 'ultra' },
  { label: 'PDF reports of any period', from: 'ultra' },
  { label: 'Big month widget and quick add widget', from: 'ultra' },
  { label: 'App icons', from: 'ultra' },
  { label: 'Compare any day on the chart', from: 'ultra' },
  { label: 'Price rise alerts and yearly costs', from: 'ultra' },
  { label: 'Totals by tag and biggest changes', from: 'ultra' },
]

/** US dollars from cents, without needless zeros for whole amounts. */
export const dollars = (cents: number) => (cents === 0 ? '$0' : `$${(cents / 100).toFixed(2)}`)

/** How much cheaper a year is than twelve months, in whole percent. */
export const yearlySaving = ({ monthly, yearly }: Record<Billing, number>) =>
  monthly === 0 ? 0 : Math.max(0, Math.floor((1 - yearly / (monthly * 12)) * 100))
