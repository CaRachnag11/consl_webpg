import { firm } from '../../lib/content'
import { handleLinkClick } from '../../lib/router'

export function Brand({ onClick }) {
  return (
    <a
      href="/"
      className="brand"
      aria-label={`${firm.name} home`}
      onClick={(e) => {
        onClick?.()
        if (window.location.pathname !== '/') handleLinkClick(e, '/')
      }}
    >
      <span className="brand-mark button-sm" aria-hidden="true">CA</span>
      <span className="title-3">{firm.name}</span>
    </a>
  )
}
