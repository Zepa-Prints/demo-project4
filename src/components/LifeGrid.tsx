import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { CLIPS, type Clip } from '../data/site'
import { InViewVideo, VideoModal } from './Media'

/* Life at KRC: three columns of real photos and clips. The outer columns drift up and the
   middle one drifts down as you scroll, a gentle parallax and nothing more. */
type Tile = { kind: 'img'; src: string; alt: string } | { kind: 'clip'; clip: Clip }
const clip = (slug: string): Tile => ({ kind: 'clip', clip: CLIPS.find((c) => c.slug === slug)! })
const img = (name: string, alt: string): Tile => ({ kind: 'img', src: `/images/site/${name}-sm.webp`, alt })

const COLS: Tile[][] = [
  [img('students-lecture', 'Boys batch in the lecture hall'), clip('orientation-2'), img('science-lab', 'Chemistry lab')],
  [clip('farewell-2024-group'), img('students-girls', 'Girls batch at orientation'), clip('inauguration-pooja'), img('faculty-group', 'The KRC faculty')],
  [img('student-speaking', 'A student addresses the batch'), clip('orientation-4'), img('transport', 'GPS-tracked buses')],
]

function Column({ tiles, y, onOpen, className = '' }: { tiles: Tile[]; y: MotionValue<number>; onOpen: (c: Clip) => void; className?: string }) {
  return (
    <motion.div style={{ y }} className={`flex flex-col gap-4 ${className}`}>
      {tiles.map((t, i) => t.kind === 'img' ? (
        <figure key={i} className="group overflow-hidden rounded-[22px] bg-mist">
          <img src={t.src} alt={`${t.alt}, KRC Academy Vijayawada`} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
          <figcaption className="px-4 py-3 text-[14px] font-medium text-ink/70">{t.alt}</figcaption>
        </figure>
      ) : (
        <button key={i} onClick={() => onOpen(t.clip)} className="group relative block overflow-hidden rounded-[22px] bg-ink text-left" aria-label={`Play video: ${t.clip.title}`}>
          <InViewVideo src={t.clip.preview} poster={t.clip.poster} className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-[12px] text-ink transition-transform group-hover:scale-110" aria-hidden>▶</span>
          <span className="absolute inset-x-4 bottom-4 text-[16px] font-semibold leading-snug text-white">{t.clip.title}</span>
        </button>
      ))}
    </motion.div>
  )
}

export function LifeGrid() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<Clip | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const up = useTransform(scrollYProgress, [0, 1], [80, -80])
  const down = useTransform(scrollYProgress, [0, 1], [-60, 60])
  return (
    <section ref={ref} className="overflow-hidden bg-mist py-24 sm:py-32" aria-labelledby="life-h">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 id="life-h" className="h-lg">Life <em className="s">at</em> KRC</h2>
          <p className="lede">Orientation days, a new block opening, the farewell for the 2022–24 batch. Real moments from our own campuses. Tap a video to watch it with sound.</p>
        </div>
        {/* phones: just three, then a button */}
        <div className="mt-10 grid grid-cols-2 gap-3 md:hidden">
          {[COLS[1][0], COLS[0][0], COLS[1][1]].map((t, i) => (
            <div key={i} className={i === 0 ? 'col-span-2' : ''}>
              {t.kind === 'clip' ? (
                <button onClick={() => setOpen(t.clip)} className="group relative block w-full overflow-hidden rounded-[20px] bg-ink text-left" aria-label={`Play video: ${t.clip.title}`}>
                  <InViewVideo src={t.clip.preview} poster={t.clip.poster} className="aspect-video w-full object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[11px] text-ink" aria-hidden>▶</span>
                  <span className="absolute inset-x-4 bottom-3 text-[15px] font-semibold text-white">{t.clip.title}</span>
                </button>
              ) : (
                <img src={t.src} alt={`${t.alt}, KRC Academy Vijayawada`} loading="lazy" className="aspect-square w-full rounded-[20px] object-cover" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-14 hidden grid-cols-2 gap-4 md:grid md:grid-cols-3">
          <Column tiles={COLS[0]} y={up} onOpen={setOpen} />
          <Column tiles={COLS[1]} y={down} onOpen={setOpen} className="md:mt-10" />
          <Column tiles={COLS[2]} y={up} onOpen={setOpen} />
        </div>
        <div className="mt-8 text-center md:mt-16"><Link to="/campus-life" className="pill-ink">More photos and videos</Link></div>
      </div>
      <VideoModal clip={open} onClose={() => setOpen(null)} />
    </section>
  )
}
