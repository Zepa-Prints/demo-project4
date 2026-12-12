import { Seo, crumbs, orgLd, faqLd } from '../components/Seo'
import { PageHero, Faq, Enquiry, FinalCta } from '../components/Blocks'
import { ProgramsBento } from '../components/ProgramsBento'
import { Toppers } from '../components/Toppers'
import { StickySteps } from '../components/StickySteps'
import { FAQS, PROGRAMS, SITE } from '../data/site'

export default function ProgramsPage() {
  const courseLd = PROGRAMS.map((p) => ({
    '@context': 'https://schema.org', '@type': 'Course', name: `${p.name} (Intermediate MPC)`, description: p.summary,
    provider: { '@type': 'EducationalOrganization', name: SITE.name, sameAs: SITE.url },
    educationalLevel: 'Intermediate (Class 11 and 12)', inLanguage: 'en',
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite', location: 'Kanuru, Vijayawada', courseWorkload: 'P2Y' },
  }))
  const faqs = FAQS.slice(0, 3)
  return (
    <>
      <Seo path="/programs" title="IIT-JEE Academy & Integrated Intermediate MPC | KRC Academy Vijayawada"
        description="Two-year intermediate MPC programs with integrated JEE Main, JEE Advanced and EAPCET coaching at KRC Academy, Kanuru, Vijayawada. Weekly tests, small batches, residential options."
        keywords={['IIT JEE integrated intermediate Vijayawada', 'MPC JEE Mains coaching', 'JEE Advanced coaching Vijayawada', 'EAPCET coaching Vijayawada', 'integrated school program Vijayawada']}
        jsonLd={[orgLd, crumbs([{ name: 'Programs', path: '/programs' }]), faqLd(faqs), ...courseLd]} />
      <PageHero title={<>IIT‑JEE, built into <em className="s">intermediate.</em></>} intro="Two-year programs for students who finish Class 10 and want IIT, NIT or a top state engineering seat." image="/images/site/students-lecture" />
      <ProgramsBento />
      <Toppers />
      <StickySteps />
      <Faq items={faqs} />
      <Enquiry />
      <FinalCta />
    </>
  )
}
