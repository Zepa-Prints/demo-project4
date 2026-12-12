# KRC Academy website

Website for **Krishna Reddy's Sri Chaitanya Academy (KRC Academy)**, Kanuru, Vijayawada.
React 18 + Vite + Tailwind CSS + Framer Motion + Lenis smooth scroll, statically pre-rendered with `vite-react-ssg` so every page ships real HTML for Google.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # writes dist/ (pre-rendered pages + sitemap.xml)
npm run preview  # serve dist/ locally
```

Deploy `dist/` to Netlify (build command `npm run build`, publish directory `dist`). `public/_redirects` maps the old krccollege.com URLs (/Contact-us, /iit-jee-academy, /facilities, /blog) to the new pages.

## Where things live

| What | File |
|---|---|
| All text, results, campuses, FAQs, phone numbers | `src/data/site.ts` |
| Page SEO (title, description, keywords, JSON-LD) | top of each file in `src/pages/` + `src/components/Seo.tsx` |
| Home hero (drone video) | `src/components/Hero.tsx` |
| Percentile wall | `src/components/Percentiles.tsx` |
| Pinned video reel | `src/components/Reel.tsx` |
| Other sections | `src/components/Sections.tsx` |
| Colours and fonts | `tailwind.config.js`, `src/index.css` |

## Pages

`/` home · `/programs` · `/results` · `/campus-life` · `/after-10th` (SEO guide for Class 10 parents) · `/admissions` · `/contact`

## Media

- `public/videos/` – 1080p H.264 encodes from the original camera/drone files (denoised, sharpened, colour-lifted, loudness-normalised audio). `*-preview.mp4` are 8-second muted loops used on cards; the full clip plays in the player.
- `public/videos/hero-campus.mp4` (desktop) / `hero-campus-mobile.mp4` – from the 4K drone clip DJI_0046.
- `public/images/site/` – photos from the old krccollege.com, converted to WebP (full + `-sm`).
- `public/images/results/` – the official JEE Main result posters 2021–2025.

## Before going live – confirm with the college

- Board for the Integrated School Program (old site said "CBSE 11th–12th" in one place and "+2 MPC" in another).
- Years of excellence (old site said both "15+" and "5+"); the site currently says "BVK Group, 20+ years".
- 2025 seat counts on the Percentile wall were counted from the JEE Main 2025 poster (6 IIT, 7 NIT, 9 IIIT, 16 other).
- Enquiry form sends to WhatsApp 98485 49321 – swap for a form backend if they want leads in email/CRM.
- Add Google Search Console + Google Business Profile with the same name, address and phone as the footer.
