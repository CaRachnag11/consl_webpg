import { Quotes, User } from '@phosphor-icons/react'
import { steps, testimonials } from '../../lib/content'
import { Reveal } from '../shared/Reveal'

export function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow caption-1">How it works</p>
          <h2 id="process-title" className="heading-2">Three steps from first call to filed</h2>
        </Reveal>
        <ol className="grid-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} className="card">
              <span className="step-num button-sm" aria-hidden="true">{i + 1}</span>
              <h3 className="heading-6">{s.title}</h3>
              <p className="body-6 muted">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section id="clients" className="section" aria-labelledby="clients-title" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow caption-1">Clients</p>
          <h2 id="clients-title" className="heading-2">What clients say after consulting service</h2>
        </Reveal>
        <div className="grid-3">
          {testimonials.map((t, i) => (
            <Reveal as="figure" key={i} className="card quote">
              <Quotes size={28} weight="fill" aria-hidden="true" />
              <blockquote className="body-3">{t.quote}</blockquote>
              <footer>
                <span className="avatar" aria-hidden="true"><User size={20} /></span>
                <figcaption>
                  <p className="title-4">{t.name}</p>
                  <p className="caption-5 muted">{t.role}</p>
                </figcaption>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
