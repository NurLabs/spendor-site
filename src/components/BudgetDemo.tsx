import { useState } from 'react'
import { Art } from './Art'
import { money, readEntry, type Entry } from '@/lib/demo'

const BUDGET = 3200_00
const SPENT = 1400_00
const BILLS = 500_00
const DAYS = 13
const SHOWN = 3
const EXAMPLES = ['coffee 4.50', 'taxi 18 yesterday', 'groceries 62.30']
const START: Entry[] = [
  { label: 'Ramen with Sam', cents: 18_50, art: 'noodles', category: 'Eating out', day: 'Today' },
  { label: 'Cinema', cents: 26_00, art: 'clapper', category: 'Fun', day: 'Yesterday' },
]

/** Quick add from the app, to try on the page. Nothing that is typed leaves the browser. */
export function BudgetDemo() {
  const [text, setText] = useState('')
  const [entries, setEntries] = useState<Entry[]>([])
  const entry = readEntry(text)

  const spent = SPENT + entries.reduce((total, { cents }) => total + cents, 0)
  const left = BUDGET - spent - BILLS
  const over = left < 0

  const add = (added: Entry | null) => {
    if (!added) return
    setEntries((current) => [added, ...current])
    setText('')
  }

  return (
    <div id="try" className="mx-auto w-full max-w-[430px] scroll-mt-6">
      <div className={`relative rounded-[28px] p-6 text-white transition-colors ${over ? 'bg-linear-160 from-[#d42f3c] to-[#96172c]' : 'bg-linear-160 from-[#0a8553] to-[#05593a]'}`}>
        <Art name="wallet" size={104} className="absolute -top-7 right-4" />
        <p className="font-extrabold">{over ? 'Over budget by' : 'Left to spend'}</p>
        <p aria-live="polite" className="my-1 text-[clamp(44px,12vw,58px)] leading-none font-black tracking-tight tabular-nums">{money(left)}</p>
        <p className="mt-3 font-extrabold tabular-nums">{over ? 'Time to slow down' : `${money(Math.floor(left / DAYS))} a day for ${DAYS} days`}</p>
        <div className="my-3 h-3.5 overflow-hidden rounded-full bg-white/25">
          <div className="h-full origin-left rounded-full bg-[#ffd23f] transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${Math.min(1, (spent + BILLS) / BUDGET)})` }} />
        </div>
        <p className="text-[15px] tabular-nums">{money(spent)} spent and {money(BILLS)} in bills to come, of {money(BUDGET)}</p>
      </div>

      <form className="raised mt-4 flex items-center gap-2 rounded-[24px] bg-card py-2 pr-2 pl-4"
        onSubmit={(event) => { event.preventDefault(); add(entry) }}>
        <Art name="pencil" size={30} />
        <label htmlFor="quick" className="sr-only">Type what you spent</label>
        <input id="quick" value={text} onChange={(event) => setText(event.target.value)} autoComplete="off" maxLength={40}
          placeholder="Try “coffee 4.50”" className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-soft" />
        <button type="submit" disabled={!entry}
          className="rounded-2xl bg-accent px-4 py-2.5 font-black text-on-accent transition-opacity disabled:opacity-40">Add</button>
      </form>

      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Examples">
        {EXAMPLES.map((example) => (
          <button key={example} type="button" onClick={() => add(readEntry(example))}
            className="rounded-full border-2 border-line bg-card px-3.5 py-1.5 text-[15px] font-extrabold hover:border-accent">{example}</button>
        ))}
      </div>

      <ul className="raised mt-4 rounded-[24px] bg-card px-4 py-1">
        {[...entries, ...START].slice(0, SHOWN).map((item, i) => (
          <li key={entries.length + START.length - i} className="flex animate-[rise_200ms_ease-out] items-center gap-3 border-line py-3 not-last:border-b-2">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-track"><Art name={item.art} size={34} /></span>
            <span className="min-w-0 flex-1">
              <b className="block truncate font-extrabold">{item.label}</b>
              <span className="text-[14px] text-soft">{item.category}, {item.day.toLowerCase()}</span>
            </span>
            <span className="font-extrabold text-danger tabular-nums">−{money(item.cents)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
