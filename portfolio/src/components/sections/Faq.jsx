import { Plus } from '@phosphor-icons/react'
import { faqs, firm } from '../../lib/content'
import { Reveal } from '../shared/Reveal'

export function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title" style={{ paddingTop: 0 }}>
      <div className="container faq-grid">
        <Reveal className="section-head" style={{ marginBottom: 0 }}>
          <p className="eyebrow caption-1">FAQ</p>
          <h2 id="faq-title" className="heading-3">Questions clients ask before they call</h2>
          <p className="body-3 muted">Still unsure? Write to {firm.email} and get a reply within {firm.responseTime}.</p>
        </Reveal>
        <Reveal className="faq-list">
          {faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary className="title-3">
                {f.q}
                <Plus size={20} aria-hidden="true" />
              </summary>
              <p className="body-6">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
