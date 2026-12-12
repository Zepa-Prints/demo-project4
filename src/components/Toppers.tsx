import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { TOPPERS_2024 } from '../data/site'

/* Zepa "slider hero": a dealt fan of portrait cards with colour tags that pop up.
   Here each card is a JEE Main 2024 topper and the tag is their percentile. */
const SLOTS = [
  { x: -480, y: 34, r: -18, s: 0.88, z: 1 },
  { x: -320, y: 12, r: -10, s: 0.92, z: 2 },
  { x: -160, y: 0, r: -4, s: 0.96, z: 3 },
  { x: 0, y: -10, r: 0, s: 1, z: 4 },
  { x: 160, y: 0, r: 5, s: 0.96, z: 3 },
  { x: 320, y: 12, r: 12, s: 0.92, z: 2 },
  { x: 480, y: 34, r: 20, s: 0.88, z: 1 },
]
const ORDER = [6, 4, 2, 0, 1, 3, 5] // topper index for each slot, the 99.78 sits in the middle
const TAG = ['#4D7EFF', '#3DBF7A', '#E5484D', '#0B1530', '#7C3AED', '#0D9488', '#EA580C']

export function Toppers() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, margin: '-20% 0px' })
  const [hover, setHover] = useState<number | null>(null)
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const f = () => setScale(Math.min(1, (window.innerWidth - 24) / 1240))
    f(); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f)
  }, [])

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32" aria-labelledby="top-h">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(77,126,255,0.14),transparent)] blur-2xl" />
      <div className="wrap relative text-center">
        <p className="tag mx-auto">JEE Main 2024 · KRC students</p>
        <h2 id="top-h" className="h-xl mx-auto mt-6 max-w-[12ch]">Where <em className="s">toppers</em> are made.</h2>
      </div>

      <div ref={ref} className="relative mx-auto mt-14 h-[420px]" style={{ height: 420 * scale }}>
        <div className="absolute left-1/2 top-0 h-[420px] w-0" style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
          {SLOTS.map((slot, i) => {
            const t = TOPPERS_2024[ORDER[i]]
            const on = hover === i
            const showTag = on || (hover === null && seen && (i === 3 || i === 0 || i === 5))
            return (
              <motion.figure key={t.name}
                initial={{ x: 0, y: 260, rotate: 0, scale: 0.4, opacity: 0 }}
                animate={seen ? { x: slot.x, y: on ? slot.y - 30 : slot.y, rotate: on ? 0 : slot.r, scale: on ? slot.s * 1.08 : slot.s, opacity: 1 } : {}}
                transition={{ type: 'spring', damping: 20, stiffness: 140, delay: seen && hover === null ? 0.08 * Math.abs(i - 3) : 0 }}
                onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
                className="absolute left-0 top-10 w-[220px] cursor-pointer" style={{ zIndex: on ? 10 : slot.z, marginLeft: -110 }}>
                <div className="relative overflow-hidden rounded-[22px] bg-mist shadow-[0_30px_60px_-24px_rgba(11,21,48,0.45)] ring-4 ring-white">
                  <img src={t.img} alt={`${t.name}, KRC student, JEE Main 2024 ${t.score} percentile`} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                </div>
                <motion.figcaption initial={false} animate={{ opacity: showTag ? 1 : 0, y: showTag ? 0 : 10, scale: showTag ? 1 : 0.8 }} transition={{ type: 'spring', damping: 16, stiffness: 300 }}
                  className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-bold text-white shadow-lg" style={{ background: TAG[i], rotate: slot.r / 2 }}>
                  {t.score} · {t.name}
                </motion.figcaption>
              </motion.figure>
            )
          })}
        </div>
      </div>

      <div className="wrap relative mt-6 flex flex-col items-center text-center">
        <p className="lede mx-auto text-center">Seven KRC students above the 99th percentile in JEE Main 2024. Hover a card to meet them. Next year, it could be your child.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/results" className="pill-ink">See every year's results</Link>
          <Link to="/admissions" className="pill-line">Book a campus visit</Link>
        </div>
      </div>
    </section>
  )
}
