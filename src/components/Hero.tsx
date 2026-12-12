import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { SITE, TOPPERS_2024, TOPPERS_2023, waLink } from '../data/site'
import { GAP, NOTCH_H } from './Nav'

const ease = [0.22, 1, 0.36, 1] as const

/* Zepa clipped-navbar hero, with the KRC drone footage in the frame. */
export function Hero() {
  const [src, setSrc] = useState<string | null>(null)
  const [phone, setPhone] = useState('')
  useEffect(() => {
    if ((navigator as any).connection?.saveData) return
    setSrc(window.matchMedia('(max-width: 767px)').matches ? '/videos/hero-campus-mobile.mp4' : '/videos/hero-campus.mp4')
  }, [])
  const book = (e: React.FormEvent) => {
    e.preventDefault()
    window.open(waLink(`Hello KRC Academy, I'd like to book a campus visit for ${SITE.batch} admissions.${phone ? ` My number: ${phone}` : ''}`), '_blank', 'noopener')
  }
  const names = [...TOPPERS_2024, ...TOPPERS_2023.slice(0, 8)]

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-white" aria-label="Introduction">
      <div className="absolute overflow-hidden rounded-[22px] bg-ink" style={{ inset: GAP }}>
        <img src="/videos/hero-campus-poster.jpg" alt="Aerial view of the KRC Academy campus in Kanuru, Vijayawada" className="absolute inset-0 h-full w-full object-cover" {...({ fetchpriority: 'high' } as any)} />
        {src && <video src={src} autoPlay muted loop playsInline aria-hidden className="absolute inset-0 h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/25 to-ink/80" />
      </div>

      <div style={{ height: GAP + NOTCH_H }} />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-8 pt-10 text-center text-white">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold">
          <span className="h-2 w-2 animate-pulse rounded-full bg-leaf" /> Admissions {SITE.batch} open · Kanuru, Vijayawada
        </motion.p>
        <h1 className="max-w-[15ch] text-[clamp(2.8rem,7vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
          <span className="sr-only">KRC Academy, Vijayawada: </span>
          <motion.span className="block" initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1.1, ease, delay: 0.2 }}>Ordinary students.</motion.span>
          <motion.span className="block" initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1.1, ease, delay: 0.38 }}><em className="s">Extraordinary</em> results.</motion.span>
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.7 }} className="mt-6 max-w-[540px] text-[16px] leading-relaxed text-white/75 sm:text-[18px]">
          Krishna Reddy's Sri Chaitanya Academy. Intermediate MPC with IIT-JEE coaching built in, and a 99.78 percentile to show for it.
          <span className="mt-2 block font-telugu text-[15px] text-gold-soft" lang="te">{SITE.teluguLine}</span>
        </motion.p>

        <motion.form onSubmit={book} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.85 }}
          className="mt-9 flex w-full max-w-md items-center overflow-hidden rounded-full bg-white p-1 shadow-2xl shadow-ink/40">
          <label className="flex flex-1 items-center gap-3 pl-5 text-ink/40">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" /></svg>
            <span className="sr-only">Parent's mobile number</span>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="Parent's mobile number" className="w-full min-w-0 bg-transparent py-3 text-[15px] text-ink outline-none placeholder:text-ink/35" />
          </label>
          <button className="flex shrink-0 items-center gap-2 rounded-full bg-gold px-5 py-3 text-[14px] font-bold text-ink transition-colors hover:bg-ink hover:text-white">Book a visit
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden><path d="M5 12h14M13 5l7 7-7 7" /></svg></button>
        </motion.form>

        <div className="mt-12 w-full" style={{ maskImage: 'linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)', WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)' }}>
          <p className="mb-3 text-[12px] font-semibold text-white/50">JEE Main toppers from KRC</p>
          <div className="marquee flex w-max items-center gap-12" aria-hidden>
            {[...names, ...names].map((t, i) => (
              <span key={i} className="whitespace-nowrap text-[16px] font-semibold text-white/80">{t.name} <span className="text-gold">{t.score}</span></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
