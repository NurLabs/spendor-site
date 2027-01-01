/** Site-wide facts. Pages read them from here. */
export const SITE = {
  name: 'Spendor',
  developer: 'NurLabs',
  url: 'https://nurlabs.github.io/spendor-site',
  description:
    'A fast, private expense tracker. Spendor subtracts your spending and upcoming bills from your budget, so you always know what you can still spend.',
  status: 'Coming soon to iPhone and Android',
  themeColor: '#0a8553',
  /** Also written in the privacy policy and the terms. */
  email: 'shahbaazalam78@gmail.com',
} as const

export type RouteMeta = { path: string; title: string; description: string }
export const ROUTES: RouteMeta[] = [
  { path: '/', title: 'Spendor: private expense tracker and budget app', description: SITE.description },
  { path: '/pricing', title: 'Pricing · Spendor', description: 'Spendor is free, with no ads. Compare Free, Pro and Ultra, and see everything each plan includes.' },
  { path: '/support', title: 'Support · Spendor', description: 'How to use Spendor, and answers about plans, backups, reminders, the widget and your data.' },
  { path: '/privacy', title: 'Privacy Policy · Spendor', description: 'What happens to your data in Spendor. We don’t collect it, and we can’t see it.' },
  { path: '/terms', title: 'Terms of Use · Spendor', description: 'The terms for using the Spendor app, in plain words.' },
]
export const NOT_FOUND = `Page not found · ${SITE.name}`
