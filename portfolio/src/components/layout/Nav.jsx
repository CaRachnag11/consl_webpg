import { useEffect, useState } from 'react'
import { cta, nav } from '../../lib/content'
import { useActiveSection } from '../../hooks/useReveal'
import { navigate } from '../../lib/router'
import { Brand } from '../shared/Brand'

const STEP_MS = 60
const MAX_MS = 400
const ids = nav.map((n) => n.id)

function goToSection(event, id) {
  if (window.location.pathname !== '/') {
    event.preventDefault()
    navigate('/')
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)
  const items = [...nav, { id: 'contact', label: cta.primary, isCta: true }]

  return (
    <>
      <div className="nav-wrap">
        <nav className="nav" aria-label="Main">
          <Brand onClick={close} />
          <ul className="nav-links">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  className="title-4"
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={(e) => goToSection(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="/#contact" className="btn btn-dark button-sm nav-cta" onClick={(e) => goToSection(e, 'contact')}>
            {cta.short}
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </nav>
      </div>

      <div id="mobile-menu" className={`mobile-panel ${open ? 'open' : ''}`} aria-hidden={!open} inert={!open}>
        <ul>
          {items.map((item, i) => (
            <li key={item.id} style={{ transitionDelay: open ? `${Math.min(i * STEP_MS, MAX_MS)}ms` : '0ms' }}>
              <a
                href={`/#${item.id}`}
                className={item.isCta ? 'btn btn-primary button-lg' : 'link heading-4'}
                style={item.isCta ? { marginTop: 'var(--s-300)' } : undefined}
                aria-current={active === item.id ? 'true' : undefined}
                onClick={(e) => {
                  close()
                  goToSection(e, item.id)
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
