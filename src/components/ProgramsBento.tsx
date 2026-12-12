import { motion } from 'framer-motion'
import { PROGRAMS, SUBJECTS } from '../data/site'
import { InViewVideo } from './Media'

/* Zepa "featured2 grid": frosted bento floating over a looping video. */
export function ProgramsBento({ heading = true }: { heading?: boolean }) {
  const cards = [
    { ...PROGRAMS[0], span: 'lg:col-span-7' },
    { ...PROGRAMS[1], span: 'lg:col-span-5' },
  ]
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32" aria-labelledby="prog-h">
      <InViewVideo src="/videos/campus-aerial.mp4" poster="/videos/campus-aerial-poster.jpg" className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,21,48,0.78),rgba(11,21,48,0.55)_40%,rgba(11,21,48,0.82))]" />
      {heading && (
        <header className="relative z-[2] px-6 text-center">
          <h2 id="prog-h" className="h-lg mx-auto max-w-[18ch]">One campus. <em className="s">Two ways</em> to IIT.</h2>
          <p className="mx-auto mt-5 max-w-xl text-white/75">Both programs follow intermediate MPC with JEE preparation built into the same timetable. The difference is how deep the competitive work goes.</p>
        </header>
      )}
      {!heading && <h2 id="prog-h" className="sr-only">Programs</h2>}

      <div className="wrap relative z-[2] mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {cards.map((c, i) => (
          <motion.article key={c.slug} id={c.slug} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`glass flex flex-col overflow-hidden rounded-[22px] sm:col-span-2 ${c.span}`}>
            <div className="p-7 sm:p-9">
              <p className="text-[13px] font-semibold text-gold-soft">{c.who}</p>
              <h3 className="mt-2 text-[clamp(1.6rem,2.4vw,2.2rem)] font-semibold tracking-[-0.03em]">{c.name}</h3>
              <p className="mt-3 max-w-[52ch] text-white/75">{c.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {c.points.map((p) => <li key={p} className="rounded-full bg-white/10 px-3 py-1.5 text-[13px] text-white/85">{p}</li>)}
              </ul>
            </div>
            <div className="mt-auto px-7 sm:px-9">
              <img src={`${c.image}.webp`} srcSet={`${c.image}-sm.webp 900w, ${c.image}.webp 1800w`} sizes="(min-width:1024px) 50vw, 100vw" alt={`${c.name} students at KRC Academy`} loading="lazy" className="aspect-[16/8] w-full rounded-t-[16px] object-cover" />
            </div>
          </motion.article>
        ))}
        {SUBJECTS.map((s, i) => (
          <motion.article key={s.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-[22px] p-7 lg:col-span-3">
            <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{s.name}</h3>
            <p className="mt-2 text-[14.5px] text-white/70">{s.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
