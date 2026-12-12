import { Seo, crumbs, orgLd, faqLd } from '../components/Seo'
import { PageHero, Enquiry, Faq, FinalCta, Head } from '../components/Blocks'
import { FAQS, SITE } from '../data/site'

const STEPS = [
  { t: 'Call or send an enquiry', d: 'Use the form below, WhatsApp, or call 98485 49321.' },
  { t: 'Visit the campus with your child', d: 'See the classrooms, labs and hostels, and the results noticeboard.' },
  { t: 'Talk to the faculty', d: 'Discuss your child’s Class 10 marks, goals and the right program.' },
  { t: 'Confirm the seat', d: 'Complete the admission form at the campus office.' },
]

export default function Admissions() {
  const faqs = FAQS.filter((f) => /admission|hostel|transport|Guntur/i.test(f.q))
  return (
    <>
      <Seo path="/admissions" title={`Admissions ${SITE.batch} Open | KRC Academy Intermediate College, Vijayawada`}
        description={`Intermediate MPC with IIT-JEE coaching admissions for ${SITE.batch} at KRC Academy, Kanuru, Vijayawada. Residential and day scholar options for boys and girls. Call 98485 49321.`}
        keywords={[`intermediate admissions ${SITE.batch} Vijayawada`, 'junior college admission Vijayawada', 'inter first year admission Vijayawada', 'IIT JEE college admission after 10th']}
        jsonLd={[orgLd, crumbs([{ name: 'Admissions', path: '/admissions' }]), faqLd(faqs)]} />
      <PageHero title={<>Admissions <em className="s">{SITE.batch}</em> are open.</>} intro="Four steps from first call to first class." image="/images/site/students-hall" />
      <section className="bg-white py-24 sm:py-32" aria-labelledby="steps-h">
        <div className="wrap">
          <Head id="steps-h" lede="Four steps from the first call to the first class.">How admission <em className="s">works</em></Head>
          <ol className="relative mt-14 grid gap-5 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t} className="relative rounded-[26px] bg-mist p-8">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-[15px] font-bold text-white">{i + 1}</span>
                <h3 className="mt-6 text-[21px] font-semibold tracking-[-0.02em]">{s.t}</h3><p className="mt-2 text-ink/60">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Enquiry />
      <Faq items={faqs} />
      <FinalCta />
    </>
  )
}
