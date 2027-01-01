import { Link } from 'react-router'
import type { Faq } from '@/data/faq'
import { Rich } from './Rich'

/** Questions that open to show their answer. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y-2 divide-line">
      {items.map(({ question, answer, link }) => (
        <details key={question} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
            {question}
            <span aria-hidden className="text-2xl leading-none text-accent transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="pb-4 text-soft">
            <Rich text={answer} />
            {link && <> <Link to={link.to} className="font-extrabold text-accent underline underline-offset-4">{link.label}</Link>.</>}
          </p>
        </details>
      ))}
    </div>
  )
}
