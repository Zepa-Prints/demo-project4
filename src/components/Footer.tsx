import { Link } from 'react-router-dom'
import { NAV, SITE } from '../data/site'
import { Emblem } from './Logo'

export function Footer() {
  return (
    <footer className="bg-ink-900 px-3 pb-3 text-white">
      <div className="overflow-hidden rounded-[22px] bg-ink">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Emblem className="h-12 w-12 text-white" />
            <p className="mt-6 max-w-sm text-[22px] leading-snug tracking-[-0.02em]">Ordinary students. <em className="s text-gold-soft">Extraordinary results.</em></p>
            <p className="mt-3 font-telugu text-white/55" lang="te">{SITE.teluguLine}</p>
          </div>
          <nav aria-label="Footer">
            <h2 className="text-[13px] font-semibold text-white/45">Explore</h2>
            <ul className="mt-4 space-y-2.5">{[...NAV, { to: '/admissions', label: 'Admissions' }].map((n) => <li key={n.to}><Link to={n.to} className="text-white/85 hover:text-gold">{n.label}</Link></li>)}</ul>
          </nav>
          <div>
            <h2 className="text-[13px] font-semibold text-white/45">Contact</h2>
            <ul className="mt-4 space-y-2.5 text-white/85">
              <li><a href={SITE.phoneHref} className="hover:text-gold">{SITE.phone}</a></li>
              {SITE.admissionLines.map((n) => <li key={n}><a href={`tel:+91${n.replace(/\s/g, '')}`} className="hover:text-gold">{n}</a></li>)}
              <li><a href={`mailto:${SITE.email}`} className="break-all hover:text-gold">{SITE.email}</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-[13px] font-semibold text-white/45">Visit</h2>
            <address className="mt-4 not-italic text-white/85">{SITE.address.street}, {SITE.address.locality}, {SITE.address.city}, {SITE.address.region} {SITE.address.postal}</address>
            <div className="mt-6 flex gap-2">
              {Object.entries(SITE.social).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener" className="rounded-full bg-white/10 px-3.5 py-2 text-[13px] font-semibold capitalize hover:bg-white hover:text-ink">{k}</a>)}
            </div>
          </div>
        </div>
        <div className="wrap flex flex-col gap-4 border-t border-white/10 py-6 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.legal}, a {SITE.group} institution.</p>
          <a href="https://zepa.design" target="_blank" rel="noopener" className="group relative inline-flex items-center gap-2 hover:text-white">
            Made by <img src="https://res.cloudinary.com/dakrfj1oh/image/upload/v1781973374/zzepa_fur8kl.png" alt="Zepa" className="h-[18px] w-auto brightness-0 invert" loading="lazy" />
            <span className="pointer-events-none absolute bottom-full right-0 mb-3 w-56 scale-95 overflow-hidden rounded-xl opacity-0 shadow-2xl transition duration-200 group-hover:scale-100 group-hover:opacity-100"><img src="https://res.cloudinary.com/dakrfj1oh/image/upload/v1791489328/zepa_smgmir.png" alt="" loading="lazy" className="block w-full" /></span>
          </a>
        </div>
      </div>
    </footer>
  )
}
