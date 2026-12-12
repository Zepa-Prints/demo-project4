import { Seo, orgLd, faqLd, websiteLd } from '../components/Seo'
import { Hero } from '../components/Hero'
import { Statement } from '../components/Statement'
import { Toppers } from '../components/Toppers'
import { ResultsGlass } from '../components/ResultsGlass'
import { ProgramsBento } from '../components/ProgramsBento'
import { LifeGrid } from '../components/LifeGrid'
import { Campuses } from '../components/Campuses'
import { StickySteps } from '../components/StickySteps'
import { InsideBento } from '../components/InsideBento'
import { Enquiry, Faq, FinalCta } from '../components/Blocks'
import { FAQS, SITE } from '../data/site'
import { POSTS } from '../data/blog'
import { BlogTeaser } from '../components/BlogCards'

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        title="KRC Academy Vijayawada | Best Intermediate College with JEE Main & IIT-JEE Coaching"
        description={`Krishna Reddy's Sri Chaitanya (KRC) Academy, Kanuru, Vijayawada: intermediate MPC with integrated JEE Main, JEE Advanced and EAPCET coaching after 10th. 99.78 percentile in JEE Main 2024, 6 IIT seats in 2025. Residential campuses for boys and girls. Admissions ${SITE.batch} open.`}
        keywords={['JEE Main coaching in Vijayawada', 'IIT JEE coaching Vijayawada', 'best junior college in Vijayawada for IIT', 'intermediate MPC with JEE coaching', 'IIT-JEE integrated junior college', 'JEE Mains coaching after 10th', 'residential junior college Vijayawada', 'girls residential junior college Vijayawada', 'boys hostel junior college Vijayawada', 'best intermediate college near Guntur', 'junior college Kanuru', 'EAPCET coaching Vijayawada', 'JEE Advanced coaching Andhra Pradesh', 'Sri Chaitanya Kanuru Vijayawada', 'Krishna Reddy Chaitanya junior college']}
        jsonLd={[orgLd, websiteLd, faqLd(FAQS)]}
      />
      <Hero />
      <Campuses />
      <Statement />
      <Toppers />
      <ResultsGlass />
      <ProgramsBento />
      <LifeGrid />
      <StickySteps />
      <InsideBento />
      <BlogTeaser posts={POSTS} />
      <Faq />
      <Enquiry />
      <FinalCta />
    </>
  )
}
