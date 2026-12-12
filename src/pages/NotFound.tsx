import { Link } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80vh] flex-col justify-center pt-24">
      <Head><title>Page not found | KRC Academy</title><meta name="robots" content="noindex" /></Head>
      <p className="text-[10rem] font-semibold leading-none tracking-[-0.06em] text-sky">404</p>
      <h1 className="h-lg">This page has moved or never existed.</h1>
      <div className="mt-8 flex gap-3"><Link to="/" className="pill-ink">Go to the home page</Link><Link to="/admissions" className="pill-line">Admissions</Link></div>
    </section>
  )
}
