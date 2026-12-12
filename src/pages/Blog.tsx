import { Seo, crumbs, orgLd } from '../components/Seo'
import { PageHero, Enquiry, FinalCta } from '../components/Blocks'
import { BlogCard } from '../components/BlogCards'
import { POSTS } from '../data/blog'
import { SITE } from '../data/site'

export default function Blog() {
  const ld = {
    '@context': 'https://schema.org', '@type': 'Blog', name: 'KRC Academy Blog: JEE Main preparation', url: SITE.url + '/blog', inLanguage: 'en-IN',
    publisher: { '@id': SITE.url + '/#org' },
    blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.date, dateModified: p.updated, image: `${SITE.url}${p.cover}-og.jpg` })),
  }
  return (
    <>
      <Seo path="/blog" title="JEE Main 2027 Preparation Blog | Syllabus, Pattern, Tips | KRC Academy Vijayawada"
        description="Free JEE Main 2027 guides from KRC Academy, Vijayawada: syllabus and exam pattern, high-weightage chapters, preparation tips and tricks, and the basics to master after Class 10."
        keywords={['JEE Main 2027 preparation', 'JEE Main blog', 'JEE Mains tips', 'JEE Main syllabus 2027', 'IIT JEE preparation Vijayawada', 'JEE coaching blog']}
        jsonLd={[orgLd, ld, crumbs([{ name: 'Blog', path: '/blog' }])]} />
      <PageHero title={<>JEE Main, <em className="s">explained.</em></>} intro="Plain-language guides on the JEE Main syllabus, exam pattern and preparation, written by the KRC Academy faculty for students and parents." image="/images/site/students-lecture" />
      <section className="bg-white py-24 sm:py-32" aria-label="Articles">
        <div className="wrap grid gap-x-6 gap-y-14 md:grid-cols-2">
          {POSTS.map((p, i) => <BlogCard key={p.slug} post={p} i={i} big={i === 0} />)}
        </div>
      </section>
      <Enquiry />
      <FinalCta />
    </>
  )
}
