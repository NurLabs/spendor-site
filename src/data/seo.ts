import { FAQ, plain } from './faq.ts'
import { PLANS } from './plans.ts'
import { SITE } from './site.ts'

const page = (route: string) => SITE.url + (route === '/' ? '/' : `${route}/`)

const app = {
  '@type': 'MobileApplication',
  name: SITE.name,
  description: SITE.description,
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Android, iOS',
  image: `${SITE.url}/img/icon.png`,
  publisher: { '@type': 'Organization', name: SITE.developer, email: SITE.email, url: page('/') },
  offers: PLANS.map(({ name, price }) => ({ '@type': 'Offer', name, price: (price.monthly / 100).toFixed(2), priceCurrency: 'USD' })),
}

const faqPage = (items: typeof FAQ) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: plain(answer) },
  })),
})

const crumbs = (route: string, title: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: SITE.name, item: page('/') },
    { '@type': 'ListItem', position: 2, name: title.split(' · ')[0], item: page(route) },
  ],
})

/** Structured data for a page, so search engines can show the app, its prices and answers. */
export function structuredData(route: string, title: string) {
  const graph: object[] =
    route === '/'
      ? [{ '@type': 'WebSite', name: SITE.name, url: page('/') }, app]
      : route === '/support' ? [faqPage(FAQ), crumbs(route, title)]
      : route === '/pricing' ? [app, crumbs(route, title)]
      : [crumbs(route, title)]
  return { '@context': 'https://schema.org', '@graph': graph }
}
