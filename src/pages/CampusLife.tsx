import { useState } from 'react'
import { motion } from 'framer-motion'
import { Seo, crumbs, orgLd } from '../components/Seo'
import { PageHero, Enquiry, FinalCta, Head } from '../components/Blocks'
import { Campuses } from '../components/Campuses'
import { InsideBento } from '../components/InsideBento'
import { ClipCard, VideoModal } from '../components/Media'
import { CLIPS, SITE, type Clip } from '../data/site'

const PHOTOS = [
  ['students-lecture', 'Boys batch in the lecture hall'], ['students-girls', 'Girls batch at orientation'],
  ['faculty-students-wide', 'Faculty and students, 2024'], ['student-speaking', 'A student addresses the batch'],
  ['students-boys', 'Boys batch, Kanuru'], ['results-celebration', 'Celebrating JEE Main 2023'],
  ['students-seminar', 'Seminar at the girls campus'], ['faculty-group', 'The KRC faculty'], ['students-hall', 'Students at a parents meet'],
]

export default function CampusLife() {
  const [open, setOpen] = useState<Clip | null>(null)
  const videoLd = CLIPS.map((c) => ({ '@context': 'https://schema.org', '@type': 'VideoObject', name: `${c.title} | ${SITE.short}`, description: `${c.event} at KRC Academy, Kanuru, Vijayawada.`, thumbnailUrl: SITE.url + c.poster, contentUrl: SITE.url + c.src, uploadDate: '2024-07-15' }))
  return (
    <>
      <Seo path="/campus-life" title="Campus Life at KRC Academy | Videos & Photos, Kanuru, Vijayawada"
        description="Watch orientation days, inaugurations and the 2024 farewell at KRC Academy, Vijayawada. See classrooms, labs, hostels and transport across our five campuses."
        keywords={['KRC campus Vijayawada', 'junior college hostel Vijayawada', 'KRC Kanuru campus photos']}
        jsonLd={[orgLd, crumbs([{ name: 'Campus life', path: '/campus-life' }]), ...videoLd]} />
      <PageHero title={<>Campus <em className="s">life</em></>} intro="Every clip and photo here was shot on our own campuses. No stock footage." video={{ src: '/videos/campus-aerial.mp4', poster: '/videos/campus-aerial-poster.jpg' }} />
      <Campuses />
      <section className="bg-ink-900 py-24 text-white sm:py-32" aria-labelledby="vid-h">
        <div className="wrap">
          <Head id="vid-h" light lede="Tap any clip to watch it with sound.">Every <em className="s">video</em></Head>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CLIPS.map((c, i) => <ClipCard key={c.slug} clip={c} onOpen={setOpen} className={i === 0 ? 'aspect-video md:col-span-2 lg:row-span-2 lg:aspect-auto' : 'aspect-video'} />)}
          </div>
        </div>
      </section>
      <section className="bg-white py-24 sm:py-32" aria-labelledby="pho-h">
        <div className="wrap">
          <Head id="pho-h">Photo <em className="s">album</em></Head>
          <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {PHOTOS.map(([b, alt], i) => (
              <motion.figure key={b} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }} className="group mb-5 break-inside-avoid overflow-hidden rounded-[22px]">
                <div className="overflow-hidden"><img src={`/images/site/${b}-sm.webp`} alt={`${alt}, KRC Academy Vijayawada`} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-105" /></div>
                <figcaption className="bg-mist px-5 py-3 text-[14px] font-medium text-ink/70">{alt}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
      <InsideBento />
      <Enquiry />
      <FinalCta />
      <VideoModal clip={open} onClose={() => setOpen(null)} />
    </>
  )
}
