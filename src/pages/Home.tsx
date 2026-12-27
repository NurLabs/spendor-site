import { Link } from 'react-router'
import { Art } from '@/components/Art'
import { BudgetDemo } from '@/components/BudgetDemo'
import { EXTRAS, PRIVACY, SHOWCASE } from '@/data/features'
import { SITE } from '@/data/site'
import { image } from '@/lib/asset'

const HEADING = 'display text-[clamp(32px,5.5vw,48px)] leading-[1.08]'

export function Home() {
  return (
    <>
      <Hero />
      <Sum />
      <div id="features" className="mx-auto grid max-w-5xl scroll-mt-6 gap-20 px-5 pt-24 md:gap-28 md:pt-32">
        {SHOWCASE.map((feature, i) => <Showcase key={feature.shot} {...feature} flipped={i % 2 === 1} />)}
      </div>
      <Extras />
      <Private />
      <section className="mx-auto max-w-2xl px-5 pt-24 text-center">
        <img src={image('icon.png')} alt="" width={96} height={96} className="mx-auto rounded-[26px]" />
        <h2 className={`${HEADING} mt-6`}>Almost ready</h2>
        <p className="mt-3 text-lg text-soft">
          Spendor is on its way to iPhone and Android. Have a question or an idea before then?{' '}
          <Link to="/support" className="font-extrabold text-accent underline underline-offset-4">Tell us</Link>.
        </p>
      </section>
    </>
  )
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-x-12 gap-y-16 px-5 pt-8 md:grid-cols-[1.1fr_1fr] md:pt-14">
      <div className="max-md:text-center">
        <p className="inline-block rounded-full bg-track px-4 py-1.5 text-[15px] font-extrabold text-accent">{SITE.status}</p>
        <h1 className="display mt-5 text-[clamp(46px,8vw,80px)] leading-[0.98]">Know what you can still spend.</h1>
        <p className="mt-6 max-w-lg text-xl text-soft max-md:mx-auto">
          Most trackers tell you what’s gone. Spendor takes your budget, subtracts your spending and the bills still to come, and gives you one number to live by.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 max-md:justify-center">
          <a href="#features" className="press rounded-[20px] bg-accent px-7 py-3.5 text-lg font-black text-on-accent">See what it does</a>
          <a href="#privacy" className="font-extrabold text-accent underline underline-offset-4">Why it’s private</a>
        </div>
      </div>
      <BudgetDemo />
    </section>
  )
}

const SUM = [
  { sign: '', art: 'briefcase', label: 'Your budget', amount: '$3,200' },
  { sign: '−', art: 'cart', label: 'What you’ve spent', amount: '$1,400' },
  { sign: '−', art: 'calendar', label: 'Bills to come', amount: '$500' },
  { sign: '=', art: 'wallet', label: 'Left to spend', amount: '$1,300' },
]

function Sum() {
  return (
    <section className="mx-auto max-w-5xl px-5 pt-24 md:pt-32">
      <h2 className={`${HEADING} text-center`}>One number, bills included</h2>
      <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {SUM.map(({ sign, art, label, amount }) => {
          const result = sign === '='
          return (
            <li key={label} className={`relative rounded-[24px] px-4 py-6 text-center ${result ? 'border-2 border-b-[6px] border-lip bg-accent text-on-accent' : 'raised bg-card'}`}>
              {sign && (
                <span className="absolute top-1/2 -left-7 -translate-1/2 text-4xl font-black text-accent max-lg:hidden" aria-hidden>{sign}</span>
              )}
              <Art name={art} size={64} className="mx-auto" />
              <p className={`mt-2 ${result ? '' : 'text-soft'}`}>{label}</p>
              <p className="text-3xl font-black tabular-nums">
                <span className="lg:hidden">{sign} </span>{amount}
              </p>
            </li>
          )
        })}
      </ol>
      <p className="mt-6 text-center text-lg text-soft">With 13 days to go, that’s $100 a day.</p>
    </section>
  )
}

function Showcase({ shot, alt, title, text, points, flipped }: (typeof SHOWCASE)[number] & { flipped: boolean }) {
  return (
    <section className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
      <div className={flipped ? 'md:order-last' : ''}>
        <h2 className={HEADING}>{title}</h2>
        <p className="mt-4 text-lg text-soft">{text}</p>
        <ul className="mt-5 grid gap-3">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3"><Art name="check" size={28} className="shrink-0" />{point}</li>
          ))}
        </ul>
      </div>
      <img src={image(`shots/${shot}.webp`)} alt={alt} width={540} height={1140} loading="lazy"
        className="mx-auto w-[270px] rounded-[38px] border-8 border-[#10241b] dark:border-[#294036]" />
    </section>
  )
}

function Extras() {
  return (
    <section className="mx-auto max-w-5xl px-5 pt-24 md:pt-32">
      <h2 className={HEADING}>And the small things</h2>
      <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {EXTRAS.map(({ art, title, text }) => (
          <li key={title} className="flex gap-4">
            <Art name={art} size={56} className="shrink-0 self-start" />
            <div><h3 className="text-lg font-black">{title}</h3><p className="text-soft">{text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Private() {
  return (
    <section id="privacy" className="mx-auto mt-24 max-w-6xl scroll-mt-6 px-3 md:mt-32">
      <div className="rounded-[36px] bg-linear-160 from-[#0a8553] to-[#05593a] px-6 py-12 text-white md:px-14 md:py-16">
        <h2 className={HEADING}>We can’t see your money</h2>
        <p className="mt-4 max-w-xl text-lg">No ads, no analytics, no tracking. What you enter leaves your phone only if you send it somewhere, or through your phone’s own backup.</p>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {PRIVACY.map(({ art, title, text }) => (
            <li key={title}><Art name={art} size={72} /><h3 className="mt-2 text-xl font-black">{title}</h3><p>{text}</p></li>
          ))}
        </ul>
        <Link to="/privacy" className="mt-10 inline-block rounded-[20px] bg-white px-6 py-3 font-black text-[#075c3b]">Read the Privacy Policy</Link>
      </div>
    </section>
  )
}
