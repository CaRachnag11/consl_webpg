import { CalendarCheck, CheckCircle, ArrowRight } from '@phosphor-icons/react'
import { cta, deadlines, hero } from '../../lib/content'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow caption-1">{hero.eyebrow}</p>
          <h1 id="hero-title" className="heading-1 hero-title">
            {hero.headline.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          <p className="hero-sub title-2 muted">{hero.subheadline}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary button-md">
              {cta.primary}
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
          </div>
          <p className="hero-proof caption-2">
            <CheckCircle size={18} weight="fill" aria-hidden="true" />
            {hero.proof}
          </p>
        </div>

        <figure className="calendar" aria-label="Example compliance calendar for December">
          <div className="calendar-inner">
            <div className="calendar-head">
              <div>
                <p className="caption-3 muted">Compliance calendar</p>
                <p className="heading-6">December</p>
              </div>
              <CalendarCheck size={28} aria-hidden="true" />
            </div>
            <ul style={{ display: 'grid', gap: 'var(--s-75)' }}>
              {deadlines.map((d) => (
                <li key={d.title} className="deadline">
                  <div className="deadline-date">
                    <span className="heading-6">{d.day}</span>
                    <span className="caption-5 muted">{d.month}</span>
                  </div>
                  <div>
                    <p className="title-4">{d.title}</p>
                    <p className="caption-5 muted">{d.detail}</p>
                  </div>
                  <span className={`badge caption-4 ${d.status === 'Done' ? 'done' : ''}`}>{d.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </div>
    </section>
  )
}
