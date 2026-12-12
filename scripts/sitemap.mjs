// Builds dist/sitemap.xml from the pre-rendered pages, so every new page or blog post is
// included automatically. Priorities favour the pages parents and students search for.
import { readdirSync, statSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
const base = 'https://krccollege.com'
const dist = 'dist'
const found = []
const walk = (dir, rel = '') => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) { if (!['assets', 'images', 'videos'].includes(f)) walk(p, `${rel}/${f}`) }
    else if (f === 'index.html') found.push(rel || '/')
  }
}
walk(dist)
const pri = (u) => u === '/' ? '1.0' : /admissions|results|programs/.test(u) ? '0.9' : u.startsWith('/blog/') ? '0.8' : /blog|after-10th|campus-life/.test(u) ? '0.8' : '0.6'
const freq = (u) => u === '/' || u === '/blog' || u === '/admissions' ? 'weekly' : 'monthly'
const today = new Date().toISOString().slice(0, 10)
const urls = found.filter((u) => !u.includes('404')).sort()
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${base}${u === '/' ? '/' : u}</loc><lastmod>${today}</lastmod><changefreq>${freq(u)}</changefreq><priority>${pri(u)}</priority></url>`).join('\n')}\n</urlset>\n`
writeFileSync(join(dist, 'sitemap.xml'), xml)
console.log(`sitemap.xml written with ${urls.length} pages`)
if (!existsSync(join(dist, '404.html')) && existsSync(join(dist, 'index.html'))) { /* Netlify serves 404.html when present */ }
