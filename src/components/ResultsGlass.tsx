import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { SEATS_2025, SITE } from '../data/site'

/* Zepa "featured4 grid": two frosted cards over a photograph on a dark stage. */
export function ResultsGlass() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, margin: '-15% 0px' })
  const max = Math.max(...SEATS_2025.map((s) => s.count))
  const total = SEATS_2025.slice(0, 3).reduce((a, s) => a + s.count, 0)
  return (
    <section className="relative overflow-hidden bg-ink-900 py-24 text-white sm:py-32" aria-labelledby="res-h">
      <div className="wrap text-center">
        <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-white/45">Results</p>
        <h2 id="res-h" className="h-lg mx-auto mt-5 max-w-[16ch]">{SITE.tagline.split(' is ')[0]} is <em className="s text-gold-soft">our commitment</em></h2>
        <p className="mx-auto mt-5 max-w-xl text-white/60">Every name and percentile is printed on our noticeboard. Parents are welcome to come and check.</p>
      </div>

      <div ref={ref} className="wrap mt-14 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <motion.article initial={{ opacity: 0, x: -60 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[460px] overflow-hidden rounded-[28px]">
          <img src="/images/site/results-celebration.webp" alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/50 to-ink-900/10" />
          <div className="glass relative m-5 rounded-[22px] p-6 sm:m-7 sm:p-7">
            <div className="flex items-start justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60"><span>JEE 2025 · phase 1</span><span>Seats</span></div>
            <p className="mt-3 text-[64px] font-light leading-none tracking-[-0.04em]">{total}</p>
            <p className="text-sm text-white/60">IIT, NIT and IIIT seats for KRC students</p>
            <ul className="mt-6 space-y-4">
              {SEATS_2025.map((s, i) => (
                <li key={s.group}>
                  <div className="flex justify-between text-[14px]"><span className="font-semibold">{s.group}</span><span className="tabular-nums text-white/70">{s.count}</span></div>
                  <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-white/15">
                    <motion.div initial={{ width: 0 }} animate={seen ? { width: `${(s.count / max) * 100}%` } : {}} transition={{ duration: 1.2, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full" style={{ background: ['#3DBF7A', '#F2B01E', '#4D7EFF', '#ffffff'][i] }} />
                  </div>
                  <p className="mt-1.5 text-[12px] text-white/45">{s.places}</p>
                </li>
              ))}
            </ul>
          </div>
        </motion.article>

        <motion.article initial={{ opacity: 0, x: 60 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative min-h-[460px] overflow-hidden rounded-[28px] bg-gradient-to-br from-sky/40 to-ink-soft">
          <img src="/images/toppers/nischal.webp" alt="G. Nischal, KRC student" className="absolute bottom-0 right-0 h-[72%] max-w-[46%] rounded-tl-[28px] object-cover object-top" loading="lazy" />
          <div className="relative p-7">
            <motion.div initial={{ y: 20, opacity: 0 }} animate={seen ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.7 }}
              className="inline-block rounded-2xl bg-white p-4 pr-8 text-ink shadow-2xl">
              <p className="text-[44px] font-semibold leading-none tracking-[-0.04em]">99.78</p>
              <p className="mt-1 text-[12px] font-semibold text-ink/50">JEE Main 2024 percentile</p>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-[12px] font-bold text-white">G. Nischal</span>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 max-w-[52%] p-7">
            <p className="text-[22px] leading-snug"><em className="s">Seven students</em> above the 99th percentile, from one batch.</p>
            <Link to="/results" className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-gold hover:text-white">See all results, 2021–2025</Link>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
