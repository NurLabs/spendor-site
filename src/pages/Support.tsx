import { FaqList } from '@/components/FaqList'
import { Page } from '@/components/Page'
import { FAQ } from '@/data/faq'
import { SITE } from '@/data/site'

export const Support = () => (
  <Page art="bulb" title="Support" intro="How to use Spendor, quick answers, and a way to reach us.">
    <FaqList items={FAQ} />
    <div className="mt-6 rounded-[20px] bg-track p-5">
      <h2 className="text-lg font-black">Something else?</h2>
      <p>
        Write to <a href={`mailto:${SITE.email}`} className="break-words font-extrabold text-accent underline underline-offset-4">{SITE.email}</a>.
        If something isn’t working, include your phone’s model and the app version from <b>You → About</b>.
      </p>
    </div>
  </Page>
)
