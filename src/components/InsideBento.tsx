import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { FACILITIES, LEADERS, TESTIMONIALS } from '../data/site'

const NOTES = [
  { app: 'JEE Main 2024', title: 'G. Nischal', body: 'scored 99.78 percentile 🎉', color: '#4D7EFF', time: 'Result' },
  { app: 'JEE Main 2024', title: 'Manideep Reddy', body: 'scored 99.56 percentile', color: '#3DBF7A', time: 'Result' },
  { app: 'JEE 2025 · phase 1', title: '6 IIT seats', body: 'Kharagpur, Roorkee, Guwahati, Dhanbad, Gandhinagar, Patna', color: '#E5484D', time: 'Seats' },
  { app: 'JEE 2025 · phase 1', title: '7 NIT seats', body: 'Calicut, Warangal, Patna, Puducherry, Andhra Pradesh', color: '#F2B01E', time: 'Seats' },
  { app: 'KRC Admissions', title: 'Batch 2026–27', body: 'Admissions are open. Book a campus visit.', color: '#0B1530', time: 'Now' },
]

/* Zepa "notification" illustration: a lock-screen stack where alerts land one at a time. */
function Notifications() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { margin: '-20% 0px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    setN((x) => (x < 2 ? 2 : x))
    const t = setInterval(() => setN((x) => (x >= NOTES.length + 2 ? 1 : x + 1)), 1300)
    return () => clearInterval(t)
  }, [seen])
  const shown = NOTES.slice(0, Math.min(n, NOTES.length)).reverse()
  return (
    <div ref={ref} className="relative mx-auto h-[360px] w-full max-w-[340px]">
      <AnimatePresence initial={false}>
        {shown.map((x, i) => (
          <motion.div key={x.title} layout initial={{ opacity: 0, y: -24, scale: 0.92 }} animate={{ opacity: i > 3 ? 0 : 1 - i * 0.12, y: i * 78, scale: 1 - i * 0.02 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ type: 'spring', damping: 22, stiffness: 260 }}
            className="absolute inset-x-0 top-0 flex gap-3 rounded-[18px] border border-white/10 bg-white/[0.08] p-3.5 backdrop-blur-md">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[13px] font-bold text-white" style={{ background: x.color }}>K</span>
            <span className="min-w-0 flex-1">
              <span className="flex justify-between text-[10px] font-semibold uppercase tracking-[0.12em] text-white/45"><span>{x.app}</span><span>{x.time}</span></span>
              <span className="block truncate text-[14px] font-bold text-white">{x.title}</span>
              <span className="block truncate text-[12.5px] text-white/65">{x.body}</span>
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

function Quotes() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % TESTIMONIALS.length), 5200); return () => clearInterval(t) }, [])
  const q = TESTIMONIALS[i]
  return (
    <div className="flex h-full flex-col justify-between">
      <AnimatePresence mode="wait">
        <motion.blockquote key={i} initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }} transition={{ duration: 0.5 }}
          className="text-[clamp(20px,1.8vw,26px)] leading-snug tracking-[-0.02em]">
          “{q.quote}”
          <footer className="mt-5 text-[14px] font-semibold not-italic text-ink/60">{q.name} <span className="font-normal">· {q.role}</span></footer>
        </motion.blockquote>
      </AnimatePresence>
      <div className="mt-6 flex gap-1.5" role="tablist" aria-label="Choose a testimonial">
        {TESTIMONIALS.map((t, k) => <button key={t.name} role="tab" aria-selected={k === i} aria-label={t.name} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-8 bg-ink' : 'w-3 bg-ink/20'}`} />)}
      </div>
    </div>
  )
}

export function InsideBento() {
  const card = 'relative overflow-hidden rounded-[26px]'
  const rise = (d = 0) => ({ initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-10%' }, transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] } })
  return (
    <section className="bg-white py-24 sm:py-32" aria-labelledby="in-h">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 id="in-h" className="h-lg">Everything a JEE year <em className="s">needs</em>, on one campus.</h2>
          <p className="lede">Classrooms, labs, hostels, transport and a faculty that tracks every test. Here is what that looks like day to day.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-6 lg:grid-cols-12">
          <motion.article {...rise()} className={`${card} bg-ink p-7 text-white md:col-span-6 lg:col-span-7`}>
            <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <h3 className="text-[clamp(1.6rem,2.4vw,2.3rem)] font-semibold leading-tight tracking-[-0.03em]">Results day, <em className="s text-gold-soft">every year.</em></h3>
                <p className="mt-3 text-white/65">This is how our phones light up when JEE results arrive. Every notification here is a real KRC result.</p>
              </div>
              <Notifications />
            </div>
          </motion.article>

          <motion.article {...rise(0.08)} className={`${card} group min-h-[360px] text-white md:col-span-6 lg:col-span-5`}>
            <img src="/images/site/students-boys-sm.webp" alt="Boys batch at KRC Academy" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <h3 className="text-[24px] font-semibold tracking-[-0.02em]">Hostels for boys and girls</h3>
              <p className="mt-2 text-white/75">Separate, supervised residential campuses with 24/7 security and fixed study hours, for students from outside Vijayawada.</p>
            </div>
          </motion.article>

          {FACILITIES.slice(0, 3).map((f, i) => (
            <motion.figure {...rise(0.05 * i)} key={f.name} className={`${card} group h-[340px] md:col-span-2 lg:col-span-4`}>
              <img src={`${f.image}-sm.webp`} alt={`${f.name} at KRC Academy`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="block text-[19px] font-semibold tracking-[-0.02em]">{f.name}</span>
                <span className="mt-1 block max-h-0 overflow-hidden text-[14px] text-white/75 transition-all duration-500 group-hover:max-h-20">{f.text}</span>
              </figcaption>
            </motion.figure>
          ))}

          <motion.article {...rise()} className={`${card} bg-mist p-7 md:col-span-6 lg:col-span-7`}>
            <Quotes />
          </motion.article>

          <motion.article {...rise(0.08)} className={`${card} bg-gold-soft p-7 md:col-span-6 lg:col-span-5`}>
            <h3 className="text-[22px] font-semibold tracking-[-0.02em]">Led by the BVK Group</h3>
            <ul className="mt-5 space-y-4">
              {LEADERS.map((l) => (
                <li key={l.name} className="flex items-center gap-4">
                  <img src={`${l.image}-sm.webp`} alt={l.name} loading="lazy" className="h-16 w-16 shrink-0 rounded-2xl object-cover object-[center_25%]" />
                  <span><span className="block font-semibold leading-tight">{l.name}</span><span className="text-[14px] text-ink/60">{l.role}</span></span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[14.5px] text-ink/70">More than two decades in education across the region, now focused on IIT-JEE in Vijayawada.</p>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
