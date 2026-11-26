import { useEffect } from 'react'
import { Footer } from './components/layout/Footer'
import { Nav } from './components/layout/Nav'
import { meta } from './lib/content'
import { usePathname } from './lib/router'
import { Home } from './pages/Home'
import { NotFound, Privacy, Terms } from './pages/Legal'

const routes = {
  '/': { Page: Home, title: meta.title },
  '/privacy': { Page: Privacy, title: `Privacy policy | ${meta.title}` },
  '/terms': { Page: Terms, title: `Terms of engagement | ${meta.title}` },
}

export default function App() {
  const pathname = usePathname().replace(/\/+$/, '') || '/'
  const route = routes[pathname]

  useEffect(() => {
    document.title = route ? route.title : `Page not found | ${meta.title}`
  }, [route])

  if (pathname === '/health') {
    return <pre>{JSON.stringify({ status: 'ok' })}</pre>
  }

  if (!route) return <main id="main"><NotFound /></main>

  const { Page } = route
  return (
    <>
      <a href="#main" className="skip-link button-sm">Skip to content</a>
      <Nav />
      <main id="main">
        <Page />
      </main>
      <Footer />
    </>
  )
}
