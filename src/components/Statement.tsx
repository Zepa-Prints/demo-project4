import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { InViewVideo } from './Media'

const WAVES = encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='260' height='400' viewBox='0 0 260 400'><g fill='none' stroke='rgba(255,255,255,0.05)' stroke-width='1'><path d='M20 -20 C 60 80, -10 180, 30 400'/><path d='M80 -20 C 120 90, 50 190, 90 400'/><path d='M140 -20 C 180 80, 110 200, 150 400'/><path d='M200 -20 C 240 90, 170 190, 210 400'/></g></svg>`)

/* Zepa "video1 hero": oversized staggered type wrapped around a centred video card,
   here driven by scroll so the words slide apart as the section passes. */
export function Statement() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['-6%', '8%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['10%', '-8%'])
  const x3 = useTransform(scrollYProgress, [0, 1], ['-4%', '10%'])
  const scale = useTransform(scrollYProgress, [0.1, 0.5], [0.82, 1])
  const radius = useTransform(scrollYProgress, [0.1, 0.5], [48, 20])

  return (
    <section ref={ref} aria-label="Shape your future at KRC" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink text-white" style={{ backgroundImage: `url("data:image/svg+xml,${WAVES}")`, backgroundSize: '260px 400px' }}>
      <motion.p style={{ x: x1 }} aria-hidden className="absolute left-[7vw] top-[11vh] z-[3] mix-blend-difference text-[clamp(84px,15vw,290px)] font-extralight leading-[0.9] tracking-[-0.02em]">Shape</motion.p>
      <motion.p style={{ x: x2 }} aria-hidden className="absolute right-[6vw] top-[40vh] z-[3] mix-blend-difference text-[clamp(76px,12.5vw,250px)] font-extralight leading-[0.9]">Y<em className="s">our</em></motion.p>
      <motion.p style={{ x: x3 }} aria-hidden className="absolute bottom-[11vh] left-[18vw] z-[3] mix-blend-difference whitespace-nowrap text-[clamp(76px,11.5vw,230px)] font-extralight leading-[0.9]">F<em className="s">u</em>ture</motion.p>

      <motion.div style={{ scale, borderRadius: radius, x: '-50%', y: '-50%' }} className="absolute left-1/2 top-[48%] z-[2] aspect-video w-[86vw] overflow-hidden bg-black md:w-[min(52vw,1000px)]">
        <InViewVideo src="/videos/orientation-2.mp4" poster="/videos/orientation-2-poster.jpg" className="h-full w-full object-cover" label="Students at a KRC orientation session" />
      </motion.div>

      <div aria-hidden className="absolute left-[3.2rem] top-[44vh] z-[5] hidden text-center text-[11px] leading-[1.8] text-white/50 lg:block">✳<br />✢<br />❋</div>
      <div aria-hidden className="absolute right-[3.5rem] top-0 z-[5] hidden h-full items-center lg:flex" style={{ writingMode: 'vertical-lr', transform: 'scale(-1,-1)' }}>
        <span className="text-[11px] uppercase tracking-[0.55em] text-white/70">Kanuru · Vijayawada</span>
      </div>
      <h2 className="absolute bottom-[3.6vh] left-1/2 z-[5] w-[88vw] -translate-x-1/2 text-center text-[clamp(15px,1.4vw,22px)] font-light text-white/85 md:w-auto md:whitespace-nowrap">
        Two years of intermediate, planned around one goal: <em className="s text-gold-soft">your IIT-JEE rank.</em>
      </h2>
    </section>
  )
}
