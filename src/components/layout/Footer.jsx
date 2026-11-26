import { firm, nav } from '../../lib/content'
import { handleLinkClick } from '../../lib/router'
import { Brand } from '../shared/Brand'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div style={{ display: 'grid', gap: 'var(--s-100)' }}>
            <Brand />
            <p className="body-6 muted">{firm.practitioner} · {firm.credential}</p>
            <p className="caption-5 muted">Membership no. {firm.membershipNo} · FRN {firm.frn}</p>
          </div>
          <ul className="footer-links body-5">
            {nav.map((item) => (
              <li key={item.id}><a href={`/#${item.id}`}>{item.label}</a></li>
            ))}
            <li><a href="/privacy" onClick={(e) => handleLinkClick(e, '/privacy')}>Privacy policy</a></li>
            <li><a href="/terms" onClick={(e) => handleLinkClick(e, '/terms')}>Terms of engagement</a></li>
          </ul>
        </div>
        <div className="footer-bottom caption-5">
          <p>© {year} {firm.name}. All rights reserved.</p>
          <p>This website follows ICAI guidelines on websites of members and firms. It does not solicit work.</p>
        </div>
      </div>
    </footer>
  )
}
