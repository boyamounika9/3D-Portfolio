import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { scrollState } from '../lib/scrollStore'
import { scrollToTarget } from '../lib/useLenis'

const LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ theme, toggleTheme }) {
  const [active, setActive] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let raf
    const poll = () => {
      setActive((prev) => (prev !== scrollState.activeIndex ? scrollState.activeIndex : prev))
      setScrolled((prev) => {
        const isScrolled = window.scrollY > 40
        return prev !== isScrolled ? isScrolled : prev
      })
      raf = requestAnimationFrame(poll)
    }
    raf = requestAnimationFrame(poll)
    return () => cancelAnimationFrame(raf)
  }, [])

  const go = (id) => {
    setOpen(false)
    scrollToTarget(`#${id}`)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-ink-900/80 backdrop-blur-md border-b border-mist/10' : 'bg-transparent'
      }`}
    >
      <nav className="flex items-center justify-between px-6 sm:px-10 lg:px-20 py-5">
        <button
          onClick={() => go('hero')}
          className="font-display text-lg font-medium tracking-tight text-mist"
          data-cursor="hover"
        >
          BM<span className="text-violet-soft">.</span>
        </button>

        <ul className="hidden lg:flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest2">
          {LINKS.map((link, i) => (
            <li key={link.id}>
              <button
                onClick={() => go(link.id)}
                data-cursor="hover"
                className={`relative px-4 py-2 transition-colors duration-300 ${
                  active === i ? 'text-mist' : 'text-mist-dim hover:text-mist'
                }`}
              >
                {link.label}
                {active === i && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute left-1/2 -bottom-0.5 h-1 w-1 -translate-x-1/2 rounded-full bg-cyan"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            data-cursor="hover"
            className="p-2.5 rounded-full border border-mist/15 text-mist hover:text-cyan hover:border-cyan/50 transition-colors duration-300 flex items-center justify-center"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              go('contact')
            }}
            data-cursor="hover"
            className="btn-ghost !py-2.5 !px-5"
          >
            Let&rsquo;s talk
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 text-mist flex items-center justify-center"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
              </svg>
            )}
          </button>
          <button
            className="flex flex-col gap-1.5 p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className={`h-px w-6 bg-mist transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-6 bg-mist transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-ink-900/95 backdrop-blur-md border-b border-mist/10"
          >
            <ul className="flex flex-col px-6 py-4 gap-1 font-mono text-xs uppercase tracking-widest2">
              {LINKS.map((link, i) => (
                <li key={link.id}>
                  <button
                    onClick={() => go(link.id)}
                    className={`block w-full py-3 text-left ${active === i ? 'text-cyan' : 'text-mist-dim'}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
