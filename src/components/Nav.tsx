import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/content'

const links = [
  { href: '#story', label: 'Story' },
  { href: '#shoppilot', label: 'ShopPilot' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      /* storage can be blocked, the toggle still works for this visit */
    }
  }
  return { dark, toggle }
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { dark, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-line bg-paper/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-2" aria-label="Back to top">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-display text-sm font-bold text-paper transition-transform group-hover:-rotate-6">
            MM
          </span>
          <span className="font-display text-base font-semibold tracking-tight">{profile.shortName}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-paper-2 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:bg-paper-2"
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a
            href={profile.cv}
            target="_blank"
            rel="noopener"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Download CV
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper px-5 pb-10 pt-6 md:hidden">
          <ul className="flex flex-col">
            {links.map((l, i) => (
              <li key={l.href} className="reveal is-visible" style={{ ['--delay' as string]: `${i * 50}ms` }}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line py-5 font-display text-3xl font-semibold tracking-tight"
                >
                  {l.label}
                  <span className="text-base text-muted">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.cv}
            target="_blank"
            rel="noopener"
            className="mt-8 flex w-full items-center justify-center rounded-full bg-ink py-4 text-base font-semibold text-paper"
          >
            Download CV
          </a>
        </div>
      )}
    </header>
  )
}
