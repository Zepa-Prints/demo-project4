import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Seo, crumbs, faqLd, orgLd } from '../components/Seo'
import { Enquiry, Faq, FinalCta } from '../components/Blocks'
import { BlogCard, fmtDate } from '../components/BlogCards'
import { GAP, NOTCH_H } from '../components/Nav'
import { POSTS, postBySlug, type Block } from '../data/blog'
import { SITE } from '../data/site'

function Render({ b }: { b: Block }) {
  switch (b.t) {
    case 'h2': return <h2 id={b.id} className="mt-14 scroll-mt-28 text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-tight tracking-[-0.03em]">{b.text}</h2>
    case 'h3': return <h3 className="mt-8 text-[20px] font-semibold tracking-[-0.02em]">{b.text}</h3>
    case 'p': return <p className="mt-5 text-[17.5px] leading-[1.8] text-ink/75">{b.text}</p>
    case 'ul': return <ul className="mt-5 space-y-3">{b.items.map((x) => <li key={x} className="flex gap-3 text-[17px] leading-[1.7] text-ink/75"><span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-sky" />{x}</li>)}</ul>
    case 'ol': return <ol className="mt-5 space-y-4">{b.items.map((x, i) => <li key={x} className="flex gap-4 text-[17px] leading-[1.7] text-ink/75"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-[13px] font-bold text-white">{i + 1}</span><span>{x}</span></li>)}</ol>
    case 'note': return <p className="mt-7 rounded-[18px] border-l-4 border-gold bg-gold-soft/50 p-5 text-[16.5px] leading-relaxed text-ink/80">{b.text}</p>
    case 'table': return (
      <figure className="mt-7 overflow-x-auto rounded-[18px] ring-1 ring-ink/10">
        <table className="w-full min-w-[480px] text-left text-[15.5px]">
          <thead className="bg-ink text-white"><tr>{b.head.map((h) => <th key={h} scope="col" className="px-5 py-3.5 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{b.rows.map((r, i) => <tr key={i} className={i % 2 ? 'bg-mist' : 'bg-white'}>{r.map((c, k) => <td key={k} className={`px-5 py-3.5 ${k === 0 ? 'font-semibold' : 'text-ink/75'}`}>{c}</td>)}</tr>)}</tbody>
        </table>
        {b.caption && <figcaption className="bg-white px-5 py-3 text-[13.5px] text-ink/55">{b.caption}</figcaption>}
      </figure>
    )
  }
}

export default function BlogPost({ slug }: { slug: string }) {
  const post = postBySlug(slug)!
  const toc = post.body.filter((b): b is Extract<Block, { t: 'h2' }> => b.t === 'h2')
  const related = POSTS.filter((p) => p.slug !== slug).slice(0, 3)
  const url = `${SITE.url}/blog/${post.slug}`
  const articleLd = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', mainEntityOfPage: url, headline: post.title, description: post.description,
    image: [`${SITE.url}${post.cover}-og.jpg`], datePublished: post.date, dateModified: post.updated, inLanguage: 'en-IN',
    author: { '@type': 'Organization', name: 'KRC Academy Faculty', url: SITE.url }, publisher: { '@id': SITE.url + '/#org' },
    keywords: post.keywords.join(', '), articleSection: post.category,
  }
  return (
    <>
      <Seo path={`/blog/${post.slug}`} title={`${post.seoTitle} | KRC Academy`} description={post.description} keywords={post.keywords} image={`${post.cover}-og.jpg`}
        article={{ published: post.date, modified: post.updated, section: post.category }}
        jsonLd={[orgLd, articleLd, faqLd(post.faqs), crumbs([{ name: 'Blog', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }])]} />

      <article>
        <header className="relative overflow-hidden bg-white">
          <div style={{ height: GAP + NOTCH_H }} />
          <div className="wrap pb-10 pt-16 sm:pt-24">
            <nav aria-label="Breadcrumb" className="text-[14px] font-medium text-ink/50"><Link to="/" className="hover:text-ink">Home</Link> / <Link to="/blog" className="hover:text-ink">Blog</Link></nav>
            <motion.h1 initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[22ch] text-[clamp(2.3rem,5vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.045em]">{post.title}</motion.h1>
            <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-ink/65">{post.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-[14px] font-semibold text-ink/55">
              <span className="rounded-full bg-sky/10 px-3 py-1 text-sky">{post.category}</span>
              <span>KRC Academy Faculty</span><span aria-hidden>·</span>
              <time dateTime={post.updated}>Updated {fmtDate(post.updated)}</time><span aria-hidden>·</span>
              <span>{post.minutes} min read</span>
            </div>
          </div>
          <div className="px-3"><img src={`${post.cover}.webp`} alt={post.title} className="aspect-[16/7] w-full rounded-[22px] object-cover" /></div>
        </header>

        <div className="wrap grid gap-12 py-16 lg:grid-cols-[260px_1fr] lg:py-24">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-[13px] font-semibold text-ink/45">On this page</p>
              <ol className="mt-4 space-y-2.5 border-l border-ink/10">
                {toc.map((h) => <li key={h.id}><a href={`#${h.id}`} className="-ml-px block border-l-2 border-transparent pl-4 text-[14.5px] text-ink/65 hover:border-sky hover:text-ink">{h.text}</a></li>)}
              </ol>
              <Link to="/admissions" className="pill-ink mt-8">Admissions {SITE.batch}</Link>
            </div>
          </aside>
          <div className="max-w-[72ch]">
            {post.body.map((b, i) => <Render key={i} b={b} />)}
            <div className="mt-14 rounded-[24px] bg-ink p-8 text-white">
              <p className="text-[22px] font-semibold leading-snug tracking-[-0.02em]">Preparing for JEE Main from Vijayawada, Guntur or nearby?</p>
              <p className="mt-2 text-white/70">KRC Academy's intermediate MPC program builds JEE Main and Advanced preparation into the same timetable, with weekly tests and residential campuses for boys and girls.</p>
              <div className="mt-6 flex flex-wrap gap-3"><Link to="/admissions" className="pill-gold">Book a campus visit</Link><a href={SITE.phoneHref} className="pill-glass">Call 98485 49321</a></div>
            </div>
          </div>
        </div>
      </article>

      <Faq items={post.faqs} title={<>Frequently asked <em className="s">questions</em></>} />
      <section className="bg-mist py-24" aria-labelledby="rel-h">
        <div className="wrap">
          <h2 id="rel-h" className="h-md">Keep reading</h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">{related.map((p, i) => <BlogCard key={p.slug} post={p} i={i} />)}</div>
        </div>
      </section>
      <Enquiry />
      <FinalCta />
    </>
  )
}
