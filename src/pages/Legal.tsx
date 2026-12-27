import { Page } from '@/components/Page'
import { Prose } from '@/components/Prose'
import privacy from '@/content/privacy.md?raw'
import terms from '@/content/terms.md?raw'

/** The documents are exact copies from the app's repo. The page already shows their title. */
const withoutTitle = (source: string) => source.replace(/^# .*\n+/, '')

export const Privacy = () => (
  <Page art="lock" title="Privacy Policy" intro="We don’t collect your data, and we can’t see it.">
    <Prose source={withoutTitle(privacy)} />
  </Page>
)

export const Terms = () => (
  <Page art="receipt" title="Terms of Use" intro="What you can expect from Spendor, and what we ask of you.">
    <Prose source={withoutTitle(terms)} />
  </Page>
)
