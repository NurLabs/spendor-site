import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { NOT_FOUND, ROUTES, SITE } from '@/data/site'
import { image } from '@/lib/asset'

const LINKS = [
  { to: '/support', label: 'Support' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
]

export function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const route = pathname.replace(/\/$/, '') || '/'
    document.title = ROUTES.find(({ path }) => path === route)?.title ?? NOT_FOUND
  }, [pathname])

  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <>
      <a href="#main" className="sr-only rounded-xl bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10">
        Skip to content
      </a>
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <Link to="/" className="flex items-center gap-2.5 text-2xl font-black tracking-tight">
          <img src={image('icon.png')} alt="" width={40} height={40} className="rounded-xl" />
          {SITE.name}
        </Link>
        <nav aria-label="Main" className="flex gap-1 text-[15px] font-extrabold sm:text-base">
          {LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 hover:bg-track ${isActive ? 'bg-track text-accent' : ''} ${to === '/terms' ? 'max-sm:hidden' : ''}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="mx-auto mt-24 flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t-2 border-line px-5 py-8 text-[15px] text-soft">
        <p>© 2026 {SITE.developer}</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {LINKS.map(({ to, label }) => <Link key={to} to={to} className="hover:text-ink">{label}</Link>)}
          <a href={`mailto:${SITE.email}`} className="hover:text-ink">Contact</a>
        </nav>
      </footer>
    </>
  )
}
