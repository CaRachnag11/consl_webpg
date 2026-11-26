import { useSyncExternalStore } from 'react'

// Minimal history router so the template needs no routing dependency.
const listeners = new Set()

function subscribe(cb) {
  listeners.add(cb)
  window.addEventListener('popstate', cb)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('popstate', cb)
  }
}

export function usePathname() {
  return useSyncExternalStore(subscribe, () => window.location.pathname)
}

export function navigate(to) {
  if (to === window.location.pathname) return
  window.history.pushState({}, '', to)
  window.scrollTo(0, 0)
  listeners.forEach((cb) => cb())
}

export function handleLinkClick(event, to) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  navigate(to)
}
