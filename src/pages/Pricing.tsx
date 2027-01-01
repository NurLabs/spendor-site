import { CompareTable } from '@/components/CompareTable'
import { FaqList } from '@/components/FaqList'
import { PlanCards } from '@/components/PlanCards'
import { FAQ } from '@/data/faq'

const PRICING_FAQ = FAQ.filter(({ question }) => ['What does it cost?', 'Do I need an account?', 'When can I get Spendor?'].includes(question))

export function Pricing() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-6">
      <div className="text-center">
        <h1 className="display text-[clamp(38px,7vw,60px)] leading-tight">Simple plans. Free for good.</h1>
        <p className="mx-auto mt-3 max-w-xl text-lg text-soft">
          Everything you need to stay under budget is free. Pro and Ultra add more control and a deeper look at your money. No ads on any plan.
        </p>
      </div>
      <div className="mt-10"><PlanCards /></div>
      <h2 className="display mt-20 text-[clamp(30px,5vw,40px)]">Compare every feature</h2>
      <div className="mt-6"><CompareTable /></div>
      <p className="mt-4 text-sm text-soft">
        Prices are in US dollars and may differ in your country. Plans are paid through the App Store or Google Play, renew until you cancel, and aren’t on sale yet.
      </p>
      <h2 className="display mt-20 text-[clamp(30px,5vw,40px)]">Questions</h2>
      <div className="raised mt-6 rounded-[28px] bg-card px-5 py-3 sm:px-8"><FaqList items={PRICING_FAQ} /></div>
    </div>
  )
}
