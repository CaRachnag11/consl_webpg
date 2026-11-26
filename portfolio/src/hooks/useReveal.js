import { useEffect, useRef, useState } from 'react'

// Reveals an element once when it enters the viewport.
export function useReveal(rootMargin = '0px 0px -10% 0px') {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin })
    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin])

  return [ref, visible]
}

// Tracks which section id is currently in the middle of the viewport.
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  const key = ids.join(',')

  useEffect(() => {
    const nodes = key.split(',').map((id) => document.getElementById(id)).filter(Boolean)
    // Recompute from geometry so the highlight clears above the first section.
    const pick = () => {
      const line = window.innerHeight * 0.45
      const hit = nodes.find((n) => {
        const r = n.getBoundingClientRect()
        return r.top <= line && r.bottom > line
      })
      setActive(hit ? hit.id : null)
    }
    const observer = new IntersectionObserver(pick, { rootMargin: '-45% 0px -55% 0px' })
    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [key])

  return active
}
