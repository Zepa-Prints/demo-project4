import { Head } from 'vite-react-ssg'
import { SITE } from '../data/site'

type Props = {
  title: string
  description: string
  path: string
  keywords?: string[]
  image?: string
  jsonLd?: object | object[]
  article?: { published: string; modified: string; section: string }
}

const BASE_KEYWORDS = [
  'KRC Academy', 'Krishna Reddy Sri Chaitanya', 'Krishna Reddy Chaitanya Vijayawada', 'KRC college Vijayawada',
  'best intermediate college in Vijayawada', 'junior college Vijayawada', 'IIT-JEE coaching Vijayawada',
]

export function Seo({ title, description, path, keywords = [], image = SITE.ogImage, jsonLd, article }: Props) {
  const url = SITE.url + (path === '/' ? '/' : path)
  const img = image.startsWith('http') ? image : SITE.url + image
  const ld = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []
  return (
    <Head>
      <html lang="en-IN" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={[...keywords, ...BASE_KEYWORDS].join(', ')} />
      <link rel="canonical" href={url} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta property="og:type" content={article ? 'article' : 'website'} />
      {article && <meta property="article:published_time" content={article.published} />}
      {article && <meta property="article:modified_time" content={article.modified} />}
      {article && <meta property="article:section" content={article.section} />}
      <meta name="author" content="KRC Academy, Vijayawada" />
      <link rel="alternate" hrefLang="en-IN" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:site_name" content={SITE.short} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:image:alt" content={title} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      {ld.map((o, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(o)}</script>
      ))}
    </Head>
  )
}

export const orgLd = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': SITE.url + '/#org',
  name: SITE.name,
  alternateName: ['KRC Academy', 'Krishna Reddy Chaitanya', 'KRC College Vijayawada', "Krishna Reddy's Sri Chaitanya"],
  url: SITE.url,
  logo: SITE.url + '/apple-touch-icon.png',
  image: SITE.url + SITE.ogImage,
  description: 'Intermediate (MPC) junior college with integrated IIT-JEE coaching in Kanuru, Vijayawada, with residential campuses for boys and girls.',
  slogan: SITE.tagline,
  telephone: SITE.phone,
  email: SITE.email,
  parentOrganization: { '@type': 'Organization', name: 'BVK Group' },
  founder: { '@type': 'Person', name: 'B. V. Krishna Reddy' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: `${SITE.address.locality}, ${SITE.address.city}`,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postal,
    addressCountry: SITE.address.country,
  },
  areaServed: ['Vijayawada', 'Guntur', 'Tenali', 'Mangalagiri', 'Amaravati', 'Eluru', 'Machilipatnam', 'Gudivada', 'Nuzvid', 'Krishna district', 'NTR district'].map((n) => ({ '@type': 'City', name: n })),
  sameAs: Object.values(SITE.social),
  priceRange: '₹₹',
  contactPoint: [{ '@type': 'ContactPoint', telephone: SITE.phone, contactType: 'admissions', areaServed: 'IN', availableLanguage: ['English', 'Telugu', 'Hindi'] }],
  knowsAbout: ['JEE Main coaching', 'JEE Advanced coaching', 'IIT-JEE preparation', 'Intermediate MPC', 'AP EAPCET coaching', 'TS EAPCET coaching'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Programs',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'IIT-JEE Academy (Intermediate MPC + JEE Main & Advanced)' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Integrated School Program (Intermediate MPC + JEE Main & EAPCET)' } },
    ],
  },
}

export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE.url + '/#website',
  url: SITE.url,
  name: 'KRC Academy Vijayawada',
  alternateName: "Krishna Reddy's Sri Chaitanya Academy",
  inLanguage: 'en-IN',
  publisher: { '@id': SITE.url + '/#org' },
}

export const crumbs = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem', position: i + 1, name: it.name, item: SITE.url + it.path,
  })),
})

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})
