import type { RouteRecord } from 'vite-react-ssg'
import { Layout } from './components/Layout'
import { RouteError } from './components/RouteError'
import { POSTS } from './data/blog'

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <RouteError />,
    children: [
      { index: true, errorElement: <RouteError />, lazy: () => import('./pages/Home').then((m) => ({ Component: m.default })) },
      { path: 'about', errorElement: <RouteError />, lazy: () => import('./pages/About').then((m) => ({ Component: m.default })) },
      { path: 'programs', errorElement: <RouteError />, lazy: () => import('./pages/ProgramsPage').then((m) => ({ Component: m.default })) },
      { path: 'results', errorElement: <RouteError />, lazy: () => import('./pages/Results').then((m) => ({ Component: m.default })) },
      { path: 'campus-life', errorElement: <RouteError />, lazy: () => import('./pages/CampusLife').then((m) => ({ Component: m.default })) },
      { path: 'after-10th', errorElement: <RouteError />, lazy: () => import('./pages/After10th').then((m) => ({ Component: m.default })) },
      { path: 'admissions', errorElement: <RouteError />, lazy: () => import('./pages/Admissions').then((m) => ({ Component: m.default })) },
      { path: 'contact', errorElement: <RouteError />, lazy: () => import('./pages/Contact').then((m) => ({ Component: m.default })) },
      { path: 'blog', errorElement: <RouteError />, lazy: () => import('./pages/Blog').then((m) => ({ Component: m.default })) },
      ...POSTS.map((p) => ({
        path: `blog/${p.slug}`,
        errorElement: <RouteError />,
        lazy: () => import('./pages/BlogPost').then((m) => ({ Component: () => <m.default slug={p.slug} /> })),
      })),
      { path: '*', errorElement: <RouteError />, lazy: () => import('./pages/NotFound').then((m) => ({ Component: m.default })) },
    ],
  },
]
