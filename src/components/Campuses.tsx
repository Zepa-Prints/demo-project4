import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CAMPUSES } from '../data/site'

/* Five campuses: a list on the left, a large photo (or clip) on the right that swaps
   as you hover or tap a campus. On phones it becomes a swipeable row of cards. */
export function Campuses() {
  const [i, setI] = useState(0)
  const c = CAMPUSES[i]
  return (
    <section className="bg-white py-24 sm:py-32" aria-labelledby="camp-h">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 id="camp-h" className="h-lg">Five campuses. <em className="s">One standard.</em></h2>
          <p className="lede">Separate residential campuses for girls and boys, a day scholars' campus, and the main academic campus, all in and around Kanuru, Vijayawada.</p>
        </div>

        {/* desktop */}
        <div className="mt-14 hidden gap-6 lg:grid lg:grid-cols-[1fr_1.35fr]">
          <ul className="space-y-2" role="tablist" aria-label="KRC campuses">
            {CAMPUSES.map((x, k) => {
              const on = k === i
              return (
                <li key={x.slug}>
                  <button role="tab" aria-selected={on} onMouseEnter={() => setI(k)} onFocus={() => setI(k)} onClick={() => setI(k)}
                    className={`group flex w-full items-center gap-5 rounded-[22px] p-5 text-left transition-colors duration-300 ${on ? 'bg-ink text-white' : 'bg-mist hover:bg-ink/[0.06]'}`}>
                    <span className={`text-[13px] font-bold tabular-nums ${on ? 'text-gold' : 'text-ink/35'}`}>0{k + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[18px] font-semibold leading-tight tracking-[-0.02em]">{x.name}</span>
                      <span className={`mt-1 block text-[14px] ${on ? 'text-white/60' : 'text-ink/50'}`}>{x.area}</span>
                    </span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${on ? 'rotate-0 bg-gold text-ink' : '-rotate-45 bg-white text-ink/50'}`} aria-hidden>→</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="relative min-h-[560px] overflow-hidden rounded-[28px] bg-ink" role="tabpanel">
            <AnimatePresence mode="popLayout">
              <motion.div key={c.slug} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
                {c.video
                  ? <video src={c.video} poster={`${c.image}.webp`} autoPlay muted loop playsInline className="h-full w-full object-cover" aria-label={`${c.name}, ${c.area}`} />
                  : <img src={`${c.image}.webp`} alt={`${c.name}, ${c.area}, Vijayawada`} className="h-full w-full object-cover" />}
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
            <motion.div key={c.slug + 't'} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="absolute inset-x-0 bottom-0 p-8 text-white">
              <div className="flex flex-wrap gap-2">{c.tags.map((t) => <span key={t} className="glass rounded-full px-3 py-1 text-[12.5px] font-semibold">{t}</span>)}</div>
              <h3 className="mt-4 text-[30px] font-semibold leading-tight tracking-[-0.03em]">{c.name}</h3>
              <p className="mt-2 max-w-lg text-white/75">{c.text}</p>
            </motion.div>
          </div>
        </div>

        {/* phones and tablets */}
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:hidden [scrollbar-width:none]">
          {CAMPUSES.map((x, k) => (
            <article key={x.slug} className="relative h-[460px] w-[82vw] shrink-0 snap-center overflow-hidden rounded-[24px] bg-ink text-white sm:w-[60vw]">
              <img src={`${x.image}-sm.webp`} alt={`${x.name}, ${x.area}, Vijayawada`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="text-[13px] font-bold text-gold">0{k + 1} · {x.area}</span>
                <h3 className="mt-2 text-[22px] font-semibold leading-tight tracking-[-0.02em]">{x.name}</h3>
                <p className="mt-2 text-[14.5px] text-white/75">{x.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className="pill-ink">Directions to every campus</Link>
          <Link to="/admissions" className="pill-line">Book a campus visit</Link>
        </div>
      </div>
    </section>
  )
}
