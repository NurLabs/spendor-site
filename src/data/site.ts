/** Site-wide facts. Pages read them from here. */
export const SITE = {
  name: 'Spendor',
  developer: 'NurLabs',
  url: 'https://nurlabs.github.io/spendor-site',
  description:
    'A fast, private expense tracker. Spendor subtracts your spending and upcoming bills from your budget, so you always know what you can still spend.',
  status: 'Coming soon to iPhone and Android',
  /** Also written in the privacy policy and the terms. */
  email: 'shahbaazalam78@gmail.com',
} as const

export type RouteMeta = { path: string; title: string; description: string }
export const ROUTES: RouteMeta[] = [
  { path: '/', title: 'Spendor: know what you can still spend', description: SITE.description },
  { path: '/support', title: 'Support · Spendor', description: 'Answers about backups, reminders, the widget and your data in Spendor, and how to reach us.' },
  { path: '/privacy', title: 'Privacy Policy · Spendor', description: 'What happens to your data in Spendor. We don’t collect it, and we can’t see it.' },
  { path: '/terms', title: 'Terms of Use · Spendor', description: 'The terms for using the Spendor app, in plain words.' },
]
export const NOT_FOUND = `Page not found · ${SITE.name}`
