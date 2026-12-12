import { Seo, crumbs, orgLd } from '../components/Seo'
import { PageHero, Enquiry } from '../components/Blocks'
import { CAMPUSES, SITE } from '../data/site'

export default function Contact() {
  const q = encodeURIComponent('Krishna Reddy Chaitanya, Kanuru, Vijayawada')
  return (
    <>
      <Seo path="/contact" title="Contact KRC Academy | Kanuru, Vijayawada | 98485 49321"
        description="Call 98485 49321 or visit KRC Academy, 121/2 Dedipya Road, near PVP Siddhartha Engineering College, Kanuru, Vijayawada. Five campuses for boys, girls and day scholars."
        keywords={['KRC Academy address', 'KRC Kanuru contact', 'Krishna Reddy Chaitanya phone number', 'junior college near PVP Siddhartha']}
        jsonLd={[orgLd, crumbs([{ name: 'Contact', path: '/contact' }])]} />
      <PageHero title={<>Visit us in <em className="s">Kanuru.</em></>} intro="The main campus is on Dedipya Road, near PVP Siddhartha Engineering College. Call ahead and we will have a faculty member free to meet you." image="/images/site/campus-wide" />
      <section className="wrap grid gap-12 py-24 sm:py-32 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="h-md">Call or write</h2>
          <dl className="mt-8 space-y-6 text-lg">
            <div><dt className="text-sm text-ink/55">Main office</dt><dd><a href={SITE.phoneHref} className="text-[34px] font-semibold tracking-[-0.03em] hover:text-sky">98485 49321</a></dd></div>
            <div><dt className="text-sm text-ink/55">Admissions</dt><dd>{SITE.admissionLines.map((n) => <a key={n} href={`tel:+91${n.replace(/\s/g, '')}`} className="mr-4 font-semibold hover:text-sky">{n}</a>)}</dd></div>
            <div><dt className="text-sm text-ink/55">Email</dt><dd><a href={`mailto:${SITE.email}`} className="font-semibold hover:text-sky">{SITE.email}</a></dd></div>
            <div><dt className="text-sm text-ink/55">Address</dt><dd>{SITE.address.street},<br />{SITE.address.locality}, {SITE.address.city}, {SITE.address.region} {SITE.address.postal}</dd></div>
          </dl>
          <h2 className="h-md mt-16">Our campuses</h2>
          <ul className="mt-6 space-y-2">
            {CAMPUSES.map((c) => <li key={c.name} className="rounded-2xl bg-mist px-5 py-4"><p className="font-semibold">{c.name}</p><p className="text-ink/55">{c.area}, Vijayawada</p></li>)}
          </ul>
        </div>
        <div className="min-h-[420px] overflow-hidden rounded-[28px] bg-mist">
          <iframe title="Map of KRC Academy, Kanuru, Vijayawada" src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[420px] w-full border-0" />
        </div>
      </section>
      <Enquiry />
    </>
  )
}
