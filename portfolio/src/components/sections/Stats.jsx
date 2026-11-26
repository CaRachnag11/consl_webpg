import { stats } from '../../lib/content'
import { Reveal } from '../shared/Reveal'

export function Stats() {
  return (
    <section aria-label="Practice at a glance">
      <div className="container">
        <Reveal as="dl" className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dt className="caption-2 muted">{s.label}</dt>
              <dd className="heading-4">{s.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
