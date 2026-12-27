import type { ReactNode } from 'react'
import { Art } from './Art'

/** A text page: picture and title, then a card with the content. */
export function Page({ art, title, intro, children }: { art: string; title: string; intro: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6">
      <div className="mb-8 px-2 text-center">
        <Art name={art} size={96} className="mx-auto" />
        <h1 className="display mt-3 text-[clamp(34px,7vw,48px)] leading-tight">{title}</h1>
        <p className="mt-2 text-lg text-soft">{intro}</p>
      </div>
      <div className="raised rounded-[28px] bg-card px-5 py-6 sm:px-10 sm:py-8">{children}</div>
    </div>
  )
}
