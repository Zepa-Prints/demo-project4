import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AFTER10_STEPS } from '../data/site'

/* Zepa "sticky grid": a sticky media frame beside tall scrolling steps.
   The step covering most of the middle of the viewport wins, and its clip resolves in. */
const MEDIA = [
  { type: 'img', src: '/images/site/students-girls-2.webp' },
  { type: 'video', src: '/videos/orientation-1-preview.mp4', poster: '/videos/orientation-1-poster.jpg' },
  { type: 'img', src: '/images/site/classroom.webp' },
  { type: 'video', src: '/videos/farewell-2024-speech-2-preview.mp4', poster: '/videos/farewell-2024-speech-2-poster.jpg' },
  { type: 'img', src: '/images/site/results-celebration.webp' },
]

export function StickySteps({ title = true }: { title?: boolean }) {
  const steps = useRef<(HTMLLIElement | null)[]>([])
  const vids = useRef<(HTMLVideoElement | null)[]>([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const ratios = new Array(AFTER10_STEPS.length).fill(0)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) ratios[Number((e.target as HTMLElement).dataset.index)] = e.isIntersecting ? e.intersectionRatio : 0
      let best = -1, br = 0
      ratios.forEach((r, i) => { if (r > br) { br = r; best = i } })
      if (best >= 0) setActive(best)
    }, { threshold: [0, 0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1], rootMargin: '-20% 0px -20% 0px' })
    steps.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])
  useEffect(() => { vids.current.forEach((v, i) => { if (!v) return; i === active ? v.play().catch(() => {}) : v.pause() }) }, [active])

  return (
    <section className="bg-mist" aria-labelledby="ss-h">
      <style>{CSS}</style>
      <div className="wrap pt-24 sm:pt-32">
        {title && (
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="ss-h" className="h-lg">Just finished <em className="s">Class 10?</em></h2>
            <p className="lede">The two years after Class 10 decide most engineering careers. This is the path we recommend to every parent who visits, whether or not they choose KRC.</p>
          </div>
        )}
        {!title && <h2 id="ss-h" className="sr-only">The plan after Class 10</h2>}
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-20">
          <div className="relative hidden lg:block">
            <div className="sticky top-24 h-[min(640px,76vh)] overflow-hidden rounded-[26px] bg-ink">
              {MEDIA.map((m, i) => m.type === 'video'
                ? <video key={i} ref={(el) => { vids.current[i] = el }} className={`ss-shot${i === active ? ' is-on' : ''}`} src={m.src} poster={(m as any).poster} muted loop playsInline preload="metadata" aria-hidden />
                : <img key={i} className={`ss-shot${i === active ? ' is-on' : ''}`} src={m.src} alt="" loading="lazy" />)}
              <div className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-[13px] font-bold text-ink backdrop-blur">Step {active + 1} of {AFTER10_STEPS.length}</div>
            </div>
          </div>
          <ol className="lg:pb-[30vh]">
            {AFTER10_STEPS.map((s, i) => (
              <li key={s.title} data-index={i} ref={(el) => { steps.current[i] = el }} className={`ss-step${i === active ? ' is-on' : ''}`}>
                <div>
                  <div className="ss-num">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="ss-title">{s.title}</h3>
                  <p className="ss-desc">{s.text}</p>
                </div>
                <div className="mb-6 overflow-hidden rounded-2xl lg:hidden">
                  {MEDIA[i].type === 'img' ? <img src={MEDIA[i].src} alt="" loading="lazy" className="aspect-video w-full object-cover" /> : <img src={(MEDIA[i] as any).poster} alt="" loading="lazy" className="aspect-video w-full object-cover" />}
                </div>
              </li>
            ))}
            <li className="pb-24 lg:pb-0"><Link to="/after-10th" className="pill-ink">Read the full guide for parents</Link></li>
          </ol>
        </div>
      </div>
    </section>
  )
}

const CSS = `
.ss-shot{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(.95);filter:blur(24px);transition:opacity .7s ease-out,transform .7s ease-out,filter .7s ease-out}
.ss-shot.is-on{opacity:1;transform:scale(1);filter:blur(0);animation:ssResolve .7s ease-out}
@keyframes ssResolve{0%{filter:blur(14px) contrast(1.15) saturate(1.2);transform:scale(1.08)}50%{filter:blur(6px) contrast(1.1)}100%{filter:blur(0) contrast(1);transform:scale(1)}}
.ss-step{display:flex;flex-direction:column-reverse;margin-bottom:40px}
@media(min-width:1024px){.ss-step{min-height:66vh;flex-direction:row;align-items:center;margin:0;padding-left:8px}}
@keyframes ssRise{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
.ss-num{font-size:60px;line-height:1;font-weight:600;color:rgba(11,21,48,.1);margin-bottom:14px;font-variant-numeric:tabular-nums;transition:color .5s}
.ss-title{font-size:clamp(28px,3.4vw,54px);line-height:1.04;letter-spacing:-.035em;font-weight:600;margin:0 0 18px;transition:color .5s}
.ss-desc{font-size:clamp(16px,1.3vw,19px);line-height:1.65;color:rgba(11,21,48,.62);max-width:40rem}
.ss-step.is-on .ss-num{color:#4D7EFF;animation:ssRise .6s cubic-bezier(.22,1,.36,1) both}
.ss-step.is-on .ss-title{animation:ssRise .6s cubic-bezier(.22,1,.36,1) 70ms both}
.ss-step.is-on .ss-desc{animation:ssRise .6s cubic-bezier(.22,1,.36,1) 140ms both}
@media(prefers-reduced-motion:reduce){.ss-shot,.ss-shot.is-on{transition:none;animation:none;filter:none;transform:none}}
`
