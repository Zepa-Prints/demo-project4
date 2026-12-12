import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, X } from 'lucide-react'
import type { Clip } from '../data/site'

/** Responsive image: expects `${base}.webp` and `${base}-sm.webp`. */
export function Pic({ base, alt, className = '', eager = false, sizes = '(min-width: 1024px) 50vw, 100vw' }: { base: string; alt: string; className?: string; eager?: boolean; sizes?: string }) {
  return (
    <img src={`${base}.webp`} srcSet={`${base}-sm.webp 900w, ${base}.webp 1800w`} sizes={sizes} alt={alt}
      loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} />
  )
}

/** Muted looping video that only plays while on screen. */
export function InViewVideo({ src, poster, className = '', label }: { src: string; poster: string; className?: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduce) el.play().catch(() => {})
      else el.pause()
    }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" className={className} aria-label={label} />
}

export function VideoModal({ clip, onClose }: { clip: Clip | null; onClose: () => void }) {
  useEffect(() => {
    if (!clip) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    const l = (window as any).__lenis; l?.stop()
    return () => { window.removeEventListener('keydown', k); l?.start() }
  }, [clip, onClose])
  return (
    <AnimatePresence>
      {clip && (
        <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-ink-900/95 p-4 sm:p-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose} role="dialog" aria-modal="true" aria-label={clip.title}>
          <motion.div initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <video src={clip.src} poster={clip.poster} controls autoPlay playsInline className="aspect-video w-full rounded-2xl bg-black" />
            <div className="mt-4 flex items-start justify-between gap-6 text-white">
              <div><p className="text-sm text-gold">{clip.event}</p><p className="text-2xl font-semibold tracking-tight">{clip.title}</p></div>
              <button onClick={onClose} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink" aria-label="Close video"><X /></button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function ClipCard({ clip, onOpen, className = '' }: { clip: Clip; onOpen: (c: Clip) => void; className?: string }) {
  const [hover, setHover] = useState(false)
  return (
    <button onClick={() => onOpen(clip)} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className={`group relative block overflow-hidden rounded-[20px] bg-ink text-left ${className}`} aria-label={`Play: ${clip.title}`}>
      <InViewVideo src={clip.preview} poster={clip.poster} className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${hover ? 'scale-[1.04]' : ''}`} />
      <span className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/10 to-transparent" />
      <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur">{clip.event}</span>
      <span className="absolute bottom-5 left-5 right-20 text-xl font-semibold tracking-tight text-white sm:text-2xl">{clip.title}</span>
      <span className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-gold text-ink transition-transform group-hover:scale-110"><Play size={18} fill="currentColor" /></span>
    </button>
  )
}
