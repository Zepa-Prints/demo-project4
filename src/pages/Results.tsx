import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Seo, crumbs, orgLd } from '../components/Seo'
import { PageHero, Enquiry, FinalCta, Head } from '../components/Blocks'
import { Toppers } from '../components/Toppers'
import { ResultsGlass } from '../components/ResultsGlass'
import { RESULT_POSTERS, TOPPERS_2023 } from '../data/site'

export default function Results() {
  const [open, setOpen] = useState<(typeof RESULT_POSTERS)[number] | null>(null)
  return (
    <>
      <Seo path="/results" title="KRC Academy Results | JEE Main 2021–2025 Toppers, Vijayawada"
        description="JEE Main results of KRC Academy, Vijayawada: 99.78 percentile in 2024, 21 students above 95 percentile in 2023, and IIT, NIT and IIIT seats in JEE 2025. See every year's result poster."
        keywords={['KRC results', 'JEE Main toppers Vijayawada', 'IIT JEE results Vijayawada college', 'best JEE results junior college Vijayawada']}
        jsonLd={[orgLd, crumbs([{ name: 'Results', path: '/results' }])]} />
      <PageHero title={<>Results, <em className="s">year after year.</em></>} intro="Names, percentiles and the institutes our students joined. Printed on our noticeboard, and here." image="/images/site/results-celebration" />
      <Toppers />
      <ResultsGlass />
      <section className="bg-white py-24 sm:py-32" aria-labelledby="r23-h">
        <div className="wrap">
          <Head id="r23-h" lede="21 KRC students above the 95th percentile in the first session of JEE Main 2023.">JEE Main <em className="s">2023</em></Head>
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOPPERS_2023.map((t, i) => (
              <motion.li key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 6) * 0.04 }}
                className="flex items-center justify-between gap-4 rounded-2xl bg-mist px-5 py-4">
                <span className="font-medium text-ink/80">{t.name}</span><span className="text-[26px] font-semibold tabular-nums tracking-[-0.03em] text-sky">{t.score}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-mist py-24 sm:py-32" aria-labelledby="post-h">
        <div className="wrap">
          <Head id="post-h" lede="The original posters for each year. Tap one to enlarge it.">The result <em className="s">posters</em></Head>
          <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {RESULT_POSTERS.map((p) => (
              <button key={p.src} onClick={() => setOpen(p)} className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-[22px] bg-white text-left" aria-label={`Enlarge ${p.title} poster`}>
                <img src={p.src} alt={`KRC Academy ${p.title} results poster`} width={p.w} height={p.h} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-[1.02]" />
                <span className="block px-5 py-4 font-semibold">{p.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-ink-900/95 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.title}>
            <motion.img initial={{ scale: 0.92 }} animate={{ scale: 1 }} src={open.src} alt={`KRC Academy ${open.title} results poster`} className="max-h-[88vh] w-auto rounded-2xl" />
            <button className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-2xl text-ink" aria-label="Close">×</button>
          </motion.div>
        )}
      </AnimatePresence>
      <Enquiry />
      <FinalCta />
    </>
  )
}
