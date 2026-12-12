import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FAQS, PROGRAMS, SITE, waLink } from '../data/site'
import { GAP, NOTCH_H } from './Nav'
import { InViewVideo } from './Media'

/* Section heading used across pages: big sans with an italic serif turn, copy beside it. */
export function Head({ id, children, lede, light = false, center = false }: { id: string; children: ReactNode; lede?: ReactNode; light?: boolean; center?: boolean }) {
  return center ? (
    <div className="text-center">
      <h2 id={id} className={`h-lg mx-auto max-w-[18ch] ${light ? 'text-white' : ''}`}>{children}</h2>
      {lede && <p className={`mx-auto mt-5 max-w-xl ${light ? 'text-white/65' : 'text-ink/60'}`}>{lede}</p>}
    </div>
  ) : (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
      <h2 id={id} className={`h-lg ${light ? 'text-white' : ''}`}>{children}</h2>
      {lede && <p className={`lede ${light ? '!text-white/65' : ''}`}>{lede}</p>}
    </div>
  )
}

/* Inner-page hero: the same clipped frame as the home page, with a photo or clip inside. */
export function PageHero({ title, intro, image, video, children }: { title: ReactNode; intro: string; image?: string; video?: { src: string; poster: string }; children?: ReactNode }) {
  return (
    <section className="relative flex min-h-[78svh] flex-col overflow-hidden bg-white">
      <div className="absolute overflow-hidden rounded-[22px] bg-ink" style={{ inset: GAP }}>
        {video ? <InViewVideo src={video.src} poster={video.poster} className="absolute inset-0 h-full w-full object-cover" />
          : image ? <img src={`${image}.webp`} alt="" className="absolute inset-0 h-full w-full object-cover" /> : null}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-ink/35 to-ink/85" />
      </div>
      <div style={{ height: GAP + NOTCH_H }} />
      <div className="wrap relative z-10 flex flex-1 flex-col justify-end pb-16 pt-16 text-white sm:pb-20">
        <motion.h1 initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="h-xl max-w-[14ch]">{title}</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-6 max-w-xl text-[17px] text-white/80 sm:text-lg">{intro}</motion.p>
        {children}
      </div>
    </section>
  )
}

export function Faq({ items = FAQS, title }: { items?: { q: string; a: string }[]; title?: ReactNode }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="bg-white py-24 sm:py-32" aria-labelledby="faq-h">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 id="faq-h" className="h-lg">{title ?? <>Questions parents <em className="s">ask us</em></>}</h2>
          <p className="lede mt-6">Not answered here? Call <a className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4" href={SITE.phoneHref}>98485 49321</a>.</p>
        </div>
        <ul className="space-y-3">
          {items.map((f, i) => {
            const on = open === i
            return (
              <li key={f.q} className={`rounded-[20px] transition-colors ${on ? 'bg-mist' : 'bg-white ring-1 ring-ink/10'}`}>
                <h3>
                  <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left">
                    <span className="text-[17px] font-semibold tracking-[-0.01em]">{f.q}</span>
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg transition-all duration-300 ${on ? 'rotate-45 bg-ink text-white' : 'bg-mist'}`} aria-hidden>+</span>
                  </button>
                </h3>
                <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden"><p className="px-6 pb-6 text-ink/65">{f.a}</p></div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Enquiry() {
  const [f, setF] = useState({ student: '', phone: '', city: 'Vijayawada', program: PROGRAMS[0].name, stay: 'Residential' })
  const [err, setErr] = useState('')
  const set = (k: keyof typeof f) => (e: any) => setF({ ...f, [k]: e.target.value })
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!f.student.trim() || !/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, '').slice(-10))) { setErr('Enter the student’s name and a 10-digit mobile number.'); return }
    setErr('')
    window.open(waLink(`Admission enquiry (${SITE.batch})\nStudent: ${f.student}\nPhone: ${f.phone}\nCity: ${f.city}\nProgram: ${f.program}\nStay: ${f.stay}\nWe would like to visit the campus.`), '_blank', 'noopener')
  }
  const field = 'mt-2 w-full rounded-2xl border-0 bg-white px-4 py-3.5 text-ink outline-none ring-1 ring-ink/10 transition focus:ring-2 focus:ring-sky'
  return (
    <section id="enquire" className="bg-mist py-24 sm:py-32" aria-labelledby="enq-h">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <h2 id="enq-h" className="h-lg">Come and <em className="s">see it</em> for yourself.</h2>
          <p className="lede mt-6">Tell us about your child and we will call you back to fix a campus visit and a talk with the faculty.</p>
          <p className="mt-8 text-ink/60">Prefer to call? <a href={SITE.phoneHref} className="font-semibold text-ink">98485 49321</a><br />Admissions: {SITE.admissionLines.join(', ')}</p>
        </div>
        <form onSubmit={submit} noValidate className="rounded-[28px] bg-white/60 p-6 ring-1 ring-ink/5 backdrop-blur sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-[13px] font-semibold">Student's name<input value={f.student} onChange={set('student')} className={field} /></label>
            <label className="text-[13px] font-semibold">Parent's mobile<input value={f.phone} onChange={set('phone')} inputMode="tel" placeholder="10-digit mobile" className={field} /></label>
            <label className="text-[13px] font-semibold">City or town<input value={f.city} onChange={set('city')} className={field} /></label>
            <label className="text-[13px] font-semibold">Program<select value={f.program} onChange={set('program')} className={field}>{PROGRAMS.map((p) => <option key={p.slug}>{p.name}</option>)}<option>Not sure yet</option></select></label>
          </div>
          <fieldset className="mt-5">
            <legend className="text-[13px] font-semibold">Stay</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {['Residential', 'Semi-residential', 'Day scholar'].map((o) => (
                <button type="button" key={o} onClick={() => setF({ ...f, stay: o })} aria-pressed={f.stay === o} className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${f.stay === o ? 'bg-ink text-white' : 'bg-white ring-1 ring-ink/10 hover:ring-ink/30'}`}>{o}</button>
              ))}
            </div>
          </fieldset>
          {err && <p role="alert" className="mt-5 text-sm font-semibold text-rank">{err}</p>}
          <button className="pill-ink mt-8 w-full justify-center py-4 sm:w-auto">Send enquiry on WhatsApp</button>
          <p className="mt-4 text-[13px] text-ink/50">Opens WhatsApp with your details filled in. Nothing is sent until you press send.</p>
        </form>
      </div>
    </section>
  )
}

/* Zepa "featured9 grid": oversized pale headline that a row of video tiles rides up and over. */
export function FinalCta() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const y = useTransform(scrollYProgress, [0, 1], [160, 0])
  const tiles = [
    { label: 'Visit the campus', href: '/contact', video: '/videos/farewell-2024-group-preview.mp4', poster: '/videos/farewell-2024-group-poster.jpg' },
    { label: 'Call admissions', href: SITE.phoneHref, video: '/videos/orientation-3-preview.mp4', poster: '/videos/orientation-3-poster.jpg' },
    { label: 'WhatsApp us', href: waLink(`Hello KRC Academy, I'd like to know about admissions for ${SITE.batch}.`), video: '/videos/inauguration-1-preview.mp4', poster: '/videos/inauguration-1-poster.jpg' },
  ]
  return (
    <section ref={ref} className="relative overflow-hidden bg-ink-900 pb-20 pt-24 text-white" aria-labelledby="cta-h">
      <h2 id="cta-h" className="text-center font-semibold uppercase leading-[0.82] tracking-[-0.05em] text-sky-pale" style={{ fontSize: 'clamp(4rem, 15vw, 15rem)' }}>
        Admissions<br /><span className="text-gold">{SITE.batch}</span>
      </h2>
      <motion.div style={{ y }} className="relative z-10 -mt-[2.5vw] grid gap-3 px-3 sm:grid-cols-3">
        {tiles.map((t, i) => (
          <a key={t.label} href={t.href} {...(t.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})} className="group block">
            <div className="aspect-[4/3] overflow-hidden rounded-[6px] bg-ink">
              <InViewVideo src={t.video} poster={t.poster} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="mt-3 flex items-center justify-between text-[13px] font-semibold uppercase tracking-[0.06em] text-sky-pale">
              <span>0{i + 1}  {t.label}</span><span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </div>
          </a>
        ))}
      </motion.div>
      <p className="mt-12 text-center"><Link to="/admissions" className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/60 hover:text-white">How admission works</Link></p>
    </section>
  )
}
