import { motion } from 'framer-motion'
import { Seo, crumbs, orgLd } from '../components/Seo'
import { PageHero, Enquiry, FinalCta, Head } from '../components/Blocks'
import { Statement } from '../components/Statement'
import { InsideBento } from '../components/InsideBento'
import { SITE } from '../data/site'

const WAYS = [
  { t: 'Concept first', d: 'Every chapter starts from why, then moves to problems. A student who understands the idea can handle a question they have never seen.', c: '#4D7EFF' },
  { t: 'Test every week', d: 'Topic tests during the week, a cumulative test at the weekend. Mistakes are caught while the chapter is still fresh.', c: '#3DBF7A' },
  { t: 'A mentor for every student', d: 'Faculty review each test with the student and share progress with parents, so nobody falls behind quietly.', c: '#E5484D' },
  { t: 'A fixed daily rhythm', d: 'Classes, self-study, doubt clearing and rest at the same time every day. Discipline is a timetable, not a lecture.', c: '#F2B01E' },
]

export default function About() {
  return (
    <>
      <Seo path="/about" title="About KRC Academy | Krishna Reddy's Sri Chaitanya, BVK Group, Vijayawada"
        description="KRC Academy is part of the BVK Group, founded by Shri B. V. Krishna Reddy. An intermediate college in Kanuru, Vijayawada with integrated IIT-JEE coaching, weekly tests and personal mentoring."
        keywords={['about KRC Academy', 'BVK Group Vijayawada', 'B V Krishna Reddy', 'Krishna Reddy Chaitanya college']}
        jsonLd={[orgLd, crumbs([{ name: 'About', path: '/about' }])]} />
      <PageHero title={<>Where legacy meets <em className="s">discipline.</em></>} intro={`${SITE.short} carries forward the ${SITE.group}'s two decades in education, with one focus: preparing intermediate students for IIT-JEE.`} image="/images/site/campus-building" />
      <section className="bg-white py-24 sm:py-32" aria-labelledby="story-h">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="story-h" className="h-lg">A college built around <em className="s">one exam.</em></h2>
            <div className="lede mt-6 space-y-4">
              <p>Shri B. V. Krishna Reddy founded the BVK Group to give students in this region a serious, structured education. KRC Academy is its answer for students who finish Class 10 with an engineering dream.</p>
              <p>The campus in Kanuru, near PVP Siddhartha Engineering College, runs on a simple idea: if a student studies the right things every day and is tested every week, results follow. Our results posters say it in Telugu: <span className="font-telugu text-ink" lang="te">{SITE.teluguLine}</span>.</p>
            </div>
          </div>
          <div className="relative">
            <img src="/images/site/faculty-students.webp" alt="KRC Academy faculty and students" loading="lazy" className="aspect-square w-full rounded-[28px] object-cover" />
            <div className="glass absolute -bottom-6 left-6 rounded-2xl bg-ink/60 px-5 py-4 text-white"><p className="text-[32px] font-semibold leading-none tracking-[-0.04em]">20+ yrs</p><p className="text-[13px] text-white/70">BVK Group in education</p></div>
          </div>
        </div>
      </section>
      <Statement />
      <section className="bg-mist py-24 sm:py-32" aria-labelledby="how-h">
        <div className="wrap">
          <Head id="how-h" lede="Four habits run through every class, every campus and every batch.">How we <em className="s">teach</em></Head>
          <dl className="mt-14 grid gap-5 sm:grid-cols-2">
            {WAYS.map((w, i) => (
              <motion.div key={w.t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="rounded-[26px] bg-white p-8 sm:p-10">
                <span className="block h-1.5 w-12 rounded-full" style={{ background: w.c }} />
                <dt className="mt-6 text-[26px] font-semibold tracking-[-0.03em]">{w.t}</dt><dd className="mt-3 text-ink/60">{w.d}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>
      <InsideBento />
      <Enquiry />
      <FinalCta />
    </>
  )
}
