import { useState } from 'react'
import { Link } from 'react-router'
import { dollars, PLANS, yearlySaving, type Billing } from '@/data/plans'

/** The three plans as cards, with a switch between monthly and yearly prices. */
export function PlanCards({ compact }: { compact?: boolean }) {
  const [billing, setBilling] = useState<Billing>('yearly')
  return (
    <div>
      <div role="radiogroup" aria-label="Billing" className="mx-auto flex w-fit gap-1 rounded-full bg-track p-1 font-extrabold">
        {(['monthly', 'yearly'] as const).map((b) => (
          <button key={b} type="button" role="radio" aria-checked={billing === b} onClick={() => setBilling(b)}
            className={`rounded-full px-5 py-2 ${billing === b ? 'bg-accent text-on-accent' : ''}`}>
            {b === 'yearly' ? <>Yearly<span className="ml-1.5 text-sm opacity-80">save up to 49%</span></> : 'Monthly'}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {PLANS.map((plan) => {
          const saving = billing === 'yearly' ? yearlySaving(plan.price) : 0
          const featured = plan.id === 'ultra'
          return (
            <li key={plan.id} className={`relative flex flex-col rounded-[28px] p-6 ${featured ? 'bg-linear-160 from-[#0a8553] to-[#05593a] text-white' : 'raised bg-card'}`}>
              {featured && <span className="absolute -top-3 right-6 rounded-full bg-[#ffc93c] px-3 py-1 text-sm font-black text-[#3a2600]">Best value</span>}
              <h3 className="text-2xl font-black">{plan.name}</h3>
              <p className={featured ? 'text-white/85' : 'text-soft'}>{plan.promise}</p>
              <p className="mt-5">
                <span className="display text-5xl">{dollars(plan.price[billing])}</span>
                {plan.price[billing] > 0 && <span className={featured ? 'text-white/85' : 'text-soft'}> / {billing === 'yearly' ? 'year' : 'month'}</span>}
              </p>
              <p className={`mt-1 h-6 text-sm font-extrabold ${featured ? 'text-[#ffc93c]' : 'text-accent'}`}>
                {saving > 0 ? `Save ${saving}% · ${dollars(Math.round(plan.price.yearly / 12))} a month` : plan.price.monthly === 0 ? 'Free for good' : ''}
              </p>
              {!compact && (
                <ul className="mt-5 grid gap-2.5">
                  {plan.highlights.map((h) => <li key={h} className="flex gap-2"><span aria-hidden>✓</span>{h}</li>)}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
      {compact && (
        <p className="mt-6 text-center">
          <Link to="/pricing" className="font-extrabold text-accent underline underline-offset-4">See everything in each plan</Link>
        </p>
      )}
    </div>
  )
}
