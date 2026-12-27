import { Page } from '@/components/Page'
import { Prose } from '@/components/Prose'
import privacy from '@/content/privacy.md?raw'
import terms from '@/content/terms.md?raw'
import { SITE } from '@/data/site'

/** The documents are exact copies from the app's repo. The page shows their title and fills in the contact. */
function prepare(source: string) {
  const { text, href } = SITE.contact
  return source
    .replace(/^# .*\n+/, '')
    .replace('**[CONTACT EMAIL]**', `[${text}](${href})`)
}

export const Privacy = () => (
  <Page art="lock" title="Privacy Policy" intro="We don’t collect your data, and we can’t see it.">
    <Prose source={prepare(privacy)} />
  </Page>
)

export const Terms = () => (
  <Page art="receipt" title="Terms of Use" intro="What you can expect from Spendor, and what we ask of you.">
    <Prose source={prepare(terms)} />
  </Page>
)
