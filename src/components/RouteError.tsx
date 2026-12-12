import { useEffect } from 'react'
import { Link, useRouteError } from 'react-router-dom'

/* Shown when a page fails to load. If the cause is a stale code chunk (common right after
   an update or a dev-server restart), reload once automatically instead of showing an error. */
export function RouteError() {
  const err = useRouteError() as Error | undefined
  const stale = /dynamically imported module|Importing a module script failed|Loading chunk/i.test(String(err?.message ?? err))
  useEffect(() => {
    if (!stale) return
    const key = 'krc-reloaded'
    if (!sessionStorage.getItem(key)) { sessionStorage.setItem(key, '1'); window.location.reload() }
  }, [stale])
  useEffect(() => { const t = setTimeout(() => sessionStorage.removeItem('krc-reloaded'), 5000); return () => clearTimeout(t) }, [])
  return (
    <section className="wrap flex min-h-[80vh] flex-col justify-center pt-24">
      <h1 className="h-lg">{stale ? 'Loading the latest version…' : <>Something went <em className="s">wrong.</em></>}</h1>
      <p className="lede mt-5">{stale ? 'If this page does not refresh by itself, reload it.' : 'Please reload the page. If it keeps happening, call 98485 49321.'}</p>
      <div className="mt-8 flex gap-3"><button onClick={() => window.location.reload()} className="pill-ink">Reload</button><Link to="/" className="pill-line">Home</Link></div>
    </section>
  )
}
