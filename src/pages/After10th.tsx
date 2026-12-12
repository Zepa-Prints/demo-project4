import { Link } from 'react-router-dom'
import { Seo, crumbs, orgLd, faqLd } from '../components/Seo'
import { PageHero, Faq, Enquiry, FinalCta, Head } from '../components/Blocks'
import { StickySteps } from '../components/StickySteps'

const FAQ10 = [
  { q: 'Which group should I take after 10th for engineering?', a: 'MPC (Maths, Physics, Chemistry) in intermediate. It is required for JEE Main, JEE Advanced, AP EAPCET and TS EAPCET, and BITSAT.' },
  { q: 'Is it better to join an integrated JEE college or take separate coaching?', a: 'For most students an integrated college is better: one timetable covers board and JEE syllabus together, there is no travel between college and coaching, and the same faculty track your progress across both.' },
  { q: 'Is Class 11 too late to start JEE preparation?', a: 'No. Two years is enough to cover the full JEE syllabus and revise it, if the student follows a fixed daily routine and writes tests every week from the first month.' },
  { q: 'Should my child stay in a hostel for intermediate?', a: 'If travel to college takes more than 45 minutes each way, a residential or semi-residential campus gives that time back for study. KRC has separate supervised campuses for boys and girls.' },
]

export default function After10th() {
  return (
    <>
      <Seo path="/after-10th" title="What to Do After 10th for IIT-JEE? A Guide for Parents in Vijayawada | KRC"
        description="Just finished Class 10? A plain guide for parents in Vijayawada, Guntur and nearby towns: choosing MPC, integrated JEE coaching, residential colleges and the two-year JEE plan."
        keywords={['what to do after 10th for IIT', 'after 10th IIT JEE preparation', 'best course after 10th for engineering', 'MPC after 10th Vijayawada', 'how to prepare for IIT JEE after 10th', 'intermediate admission Vijayawada after 10th']}
        jsonLd={[orgLd, crumbs([{ name: 'After 10th guide', path: '/after-10th' }]), faqLd(FAQ10), {
          '@context': 'https://schema.org', '@type': 'Article', headline: 'What to do after Class 10 if your child wants IIT-JEE',
          author: { '@type': 'Organization', name: 'KRC Academy' }, publisher: { '@type': 'Organization', name: 'KRC Academy' }, inLanguage: 'en-IN',
        }]} />
      <PageHero title={<>After Class 10: the plan for <em className="s">IIT‑JEE.</em></>} intro="A two-year plan for parents and students in Vijayawada, Guntur, Eluru and nearby towns. Plain advice, whichever college you choose." image="/images/site/students-girls-2" />
      <StickySteps title={false} />
      <section className="wrap bg-white py-24 sm:py-32" aria-labelledby="check-h">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <h2 id="check-h" className="h-lg">What to ask <em className="s">any college</em> before you join.</h2>
          <ul className="space-y-6 text-lg">
            {[
              ['Can we see last year’s results?', 'Ask for names and percentiles, not just a topper’s photo.'],
              ['How often are tests held, and who reviews them?', 'Weekly tests with a teacher reviewing the paper with the student make the biggest difference.'],
              ['How big is a batch?', 'Smaller batches mean doubts are cleared in class, not left for later.'],
              ['Where will my child stay and study after classes?', 'Visit the hostel and the study hall, not just the classrooms.'],
            ].map(([q, a]) => (
              <li key={q} className="rounded-[20px] bg-mist p-6"><p className="font-semibold">{q}</p><p className="mt-1 text-ink/60">{a}</p></li>
            ))}
          </ul>
        </div>
        <Link to="/results" className="pill-ink mt-12">See KRC's answers: our results</Link>
      </section>
      <Faq items={FAQ10} title={<>Common questions <em className="s">after 10th</em></>} />
      <Enquiry />
      <FinalCta />
    </>
  )
}
