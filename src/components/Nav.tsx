import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV, SITE } from '../data/site'
import { Emblem, Wordmark } from './Logo'

/* Zepa "clipped navbar": a white notch cut into the top of the first framed section,
   plus a dark glass pill that drops in once the notch has scrolled away. */
export const GAP = 12
export const NOTCH_H = 72

function Ears() {
  return (
    <>
      <svg aria-hidden className="pointer-events-none absolute z-10 hidden lg:block" style={{ top: GAP, left: '18%', width: 20, height: 20, transform: 'translateX(-100%)' }} viewBox="0 0 20 20"><path d="M 20 0 L 0 0 C 11.046 0 20 8.954 20 20 Z" fill="white" /></svg>
      <svg aria-hidden className="pointer-events-none absolute z-10 hidden lg:block" style={{ top: GAP, right: '18%', width: 20, height: 20, transform: 'translateX(100%)' }} viewBox="0 0 20 20"><path d="M 0 0 L 20 0 C 8.954 0 0 8.954 0 20 Z" fill="white" /></svg>
    </>
  )
}

function Arrow() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 5l7 7-7 7" /></svg>
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const [pill, setPill] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setPill(window.scrollY > 520)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const left = NAV.slice(0, 3)
  const right = NAV.slice(3)

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>

      {/* notch */}
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="absolute z-10 rounded-b-[16px] bg-white left-[3%] right-[3%] lg:left-[18%] lg:right-[18%]" style={{ top: GAP, height: NOTCH_H }} />
        <Ears />
        <nav aria-label="Main" className="absolute z-20 flex items-center px-5 lg:px-7 left-[3%] right-[3%] lg:left-[18%] lg:right-[18%]" style={{ top: GAP, height: NOTCH_H }}>
          <ul className="hidden items-center gap-6 lg:flex">
            {left.map((n) => <li key={n.to}><NavLink to={n.to} className={({ isActive }) => `text-[15px] font-semibold transition-colors hover:text-sky ${isActive ? 'text-sky' : 'text-ink'}`}>{n.label}</NavLink></li>)}
          </ul>
          <Link to="/" aria-label="KRC Academy home" className="lg:absolute lg:left-1/2 lg:-translate-x-1/2"><Wordmark /></Link>
          <div className="ml-auto flex items-center gap-6">
            <ul className="hidden items-center gap-6 xl:flex">
              {right.slice(0, 2).map((n) => <li key={n.to}><NavLink to={n.to} className={({ isActive }) => `text-[15px] font-semibold transition-colors hover:text-sky ${isActive ? 'text-sky' : 'text-ink'}`}>{n.label}</NavLink></li>)}
            </ul>
            <Link to="/admissions" className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-sky sm:flex">Admissions <Arrow /></Link>
            <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full bg-mist lg:hidden" aria-label="Open menu" aria-expanded={open}>
              <span className="block h-[2px] w-4 bg-ink shadow-[0_5px_0_#0B1530,0_-5px_0_#0B1530]" />
            </button>
          </div>
        </nav>
      </header>

      {/* floating pill */}
      <AnimatePresence>
        {pill && (
          <motion.div initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -90, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-ink/80 p-1.5 pl-3 text-white shadow-2xl shadow-ink/30 backdrop-blur-xl">
              <Link to="/" aria-label="KRC Academy home" className="mr-2 text-white"><Emblem className="h-8 w-8" /></Link>
              <ul className="hidden items-center md:flex">
                {NAV.map((n) => (
                  <li key={n.to}><NavLink to={n.to} className={({ isActive }) => `relative block rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${isActive ? 'bg-white/15 text-white' : 'text-white/70 hover:text-white'}`}>{n.label}</NavLink></li>
                ))}
              </ul>
              <Link to="/admissions" className="ml-1 rounded-full bg-gold px-4 py-2 text-[14px] font-bold text-ink transition-colors hover:bg-white">Apply {SITE.batch}</Link>
              <button onClick={() => setOpen(true)} className="grid h-9 w-9 place-items-center md:hidden" aria-label="Open menu"><span className="block h-[2px] w-4 bg-white shadow-[0_5px_0_#fff,0_-5px_0_#fff]" /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[70] bg-ink text-white" initial={{ clipPath: 'circle(0% at 92% 6%)' }} animate={{ clipPath: 'circle(150% at 92% 6%)' }} exit={{ clipPath: 'circle(0% at 92% 6%)' }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} role="dialog" aria-modal="true" aria-label="Menu">
            <div className="wrap flex h-20 items-center justify-between">
              <Wordmark light />
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl leading-none" aria-label="Close menu">×</button>
            </div>
            <ul className="wrap mt-8 space-y-1">
              {[{ to: '/', label: 'Home' }, ...NAV, { to: '/admissions', label: 'Admissions' }].map((n, i) => (
                <motion.li key={n.to} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <Link to={n.to} className="block py-1.5 text-[2.6rem] font-semibold tracking-[-0.04em]">{i % 2 ? <em className="s">{n.label}</em> : n.label}</Link>
                </motion.li>
              ))}
            </ul>
            <div className="wrap mt-10"><a href={SITE.phoneHref} className="pill-gold">Call 98485 49321</a></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
