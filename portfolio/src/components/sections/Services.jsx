import { Buildings, ChartLineUp, Notebook, Receipt, Scroll, ShieldCheck } from '@phosphor-icons/react'
import { services } from '../../lib/content'
import { Reveal } from '../shared/Reveal'

const icons = { Buildings, ChartLineUp, Notebook, Receipt, Scroll, ShieldCheck }

export function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow caption-1">Services</p>
          <h2 id="services-title" className="heading-2">Every filing your money touches, in one place</h2>
          <p className="title-2 muted">Pick a single service or hand over your full compliance. Either way you deal with one CA who knows your file.</p>
        </Reveal>
        <div className="grid-3">
          {services.map((s) => {
            const Icon = icons[s.icon] ?? Receipt
            return (
              <Reveal as="article" key={s.title} className="card">
                <span className="icon-tile" aria-hidden="true"><Icon size={24} /></span>
                <h3 className="heading-6">{s.title}</h3>
                <p className="body-6 muted">{s.body}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
