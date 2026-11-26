import { useEffect, useRef, useState } from 'react'
import { tagline } from '../../lib/content'

const words = tagline.split(' ')
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Words light up one at a time as the section scrolls past a trigger line.
export function Tagline() {
  const ref = useRef(null)
  const [lit, setLit] = useState(() => (reducedMotion() ? words.length : 0))

  useEffect(() => {
    if (reducedMotion()) return undefined
    let frame = 0
    const update = () => {
      frame = 0
      const node = ref.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the block top reaches 80% of the viewport, 1 when its bottom reaches 40%.
      const start = vh * 0.8
      const end = vh * 0.4
      const progress = (start - rect.top) / (start - end + rect.height)
      const next = Math.round(Math.min(Math.max(progress, 0), 1) * words.length)
      setLit((prev) => Math.max(prev, next))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="tagline" aria-label="Our promise">
      <div className="container">
        <p ref={ref} className="heading-2" aria-label={tagline}>
          {words.map((w, i) => (
            <span key={`${w}-${i}`} aria-hidden="true" className={`word ${i < lit ? 'on' : ''}`}>
              {w}{i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
