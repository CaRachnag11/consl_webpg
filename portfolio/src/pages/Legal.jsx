import { ArrowLeft } from '@phosphor-icons/react'
import { firm } from '../lib/content'
import { handleLinkClick } from '../lib/router'

const BackLink = () => (
  <a href="/" className="btn btn-outline button-sm" style={{ justifySelf: 'start' }} onClick={(e) => handleLinkClick(e, '/')}>
    <ArrowLeft size={16} aria-hidden="true" /> Back to home
  </a>
)

// Starter legal text. Have it reviewed before publishing.
export function Privacy() {
  return (
    <section className="page">
      <div className="container prose">
        <BackLink />
        <h1 className="heading-2">Privacy policy</h1>
        <p className="body-3">This policy explains how {firm.name} handles information you share through this website.</p>
        <h2 className="heading-5">What we collect</h2>
        <p className="body-3">Only the details you enter in the contact form: name, email, phone and message. This site sets no tracking cookies.</p>
        <h2 className="heading-5">How we use it</h2>
        <p className="body-3">To respond to your enquiry and, if you engage us, to deliver the agreed services. We never sell or share your data with third parties for marketing.</p>
        <h2 className="heading-5">Your rights</h2>
        <p className="body-3">You may ask us to access, correct or delete your information at any time by writing to {firm.email}.</p>
      </div>
    </section>
  )
}

export function Terms() {
  return (
    <section className="page">
      <div className="container prose">
        <BackLink />
        <h1 className="heading-2">Terms of engagement</h1>
        <p className="body-3">Content on this website is general information and is not professional advice for your specific situation.</p>
        <h2 className="heading-5">Engagements</h2>
        <p className="body-3">Work begins only after a written engagement letter that sets out the scope, fees and timelines.</p>
        <h2 className="heading-5">Professional standards</h2>
        <p className="body-3">{firm.practitioner} is a member of the Institute of Chartered Accountants of India and follows its Code of Ethics.</p>
      </div>
    </section>
  )
}

export function NotFound() {
  return (
    <section className="not-found">
      <div>
        <p className="caption-3 muted">Error 404</p>
        <h1 className="heading-2">This page is not on file</h1>
        <p className="body-3 muted">The link may be old or mistyped. Head back to the home page to find what you need.</p>
        <a href="/" className="btn btn-primary button-md" onClick={(e) => handleLinkClick(e, '/')}>
          <ArrowLeft size={18} aria-hidden="true" /> Back to home
        </a>
      </div>
    </section>
  )
}
