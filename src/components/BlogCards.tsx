import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Post } from '../data/blog'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
// Formatted by hand so the pre-rendered HTML and the browser always produce the same text.
export const fmtDate = (d: string) => { const [y, m, day] = d.split('-').map(Number); return `${day} ${MONTHS[m - 1]} ${y}` }

export function BlogCard({ post, i = 0, big = false }: { post: Post; i?: number; big?: boolean }) {
  return (
    <motion.article initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group ${big ? 'md:col-span-2' : ''}`}>
      <Link to={`/blog/${post.slug}`} className="block">
        <div className={`overflow-hidden rounded-[22px] bg-mist ${big ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}>
          <img src={`${post.cover}-sm.webp`} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        </div>
        <div className="mt-5 flex items-center gap-3 text-[13px] font-semibold text-ink/50">
          <span className="rounded-full bg-sky/10 px-3 py-1 text-sky">{post.category}</span>
          <span>{post.minutes} min read</span>
        </div>
        <h3 className={`mt-3 font-semibold tracking-[-0.025em] transition-colors group-hover:text-sky ${big ? 'text-[clamp(1.6rem,2.6vw,2.3rem)] leading-tight' : 'text-[21px] leading-snug'}`}>{post.title}</h3>
        <p className="mt-2 line-clamp-2 text-[15px] text-ink/60">{post.description}</p>
      </Link>
    </motion.article>
  )
}

export function BlogTeaser({ posts }: { posts: Post[] }) {
  return (
    <section className="bg-white py-24 sm:py-32" aria-labelledby="blog-h">
      <div className="wrap">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="blog-h" className="h-lg">JEE Main, <em className="s">explained.</em></h2>
            <p className="lede mt-4">Syllabus, exam pattern, high-weightage chapters and preparation tips from our faculty.</p>
          </div>
          <Link to="/blog" className="pill-line shrink-0 self-start sm:self-auto">All articles</Link>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => <BlogCard key={p.slug} post={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}
