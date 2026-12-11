import { useSyncExternalStore } from 'react'
import { prefersReducedMotion } from './scroll'

/*
  Light / dark mode.
  With no saved choice the page follows the system (CSS `color-scheme: light dark`).
  A manual choice is stored and set as data-theme on <html>; choosing the same mode
  as the system clears it again, so the page goes back to following the system.
  index.html applies a saved choice before the first paint, so there is no flash.
*/

export type Theme = 'light' | 'dark'

const KEY = 'theme'
const barColor: Record<Theme, string> = { light: '#ffffff', dark: '#0c0d0f' }
const listeners = new Set<() => void>()

function readSaved(): Theme | null {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

let saved: Theme | null = typeof window === 'undefined' ? null : readSaved()
const media = typeof window === 'undefined' ? null : window.matchMedia('(prefers-color-scheme: dark)')

const systemTheme = (): Theme => (media?.matches ? 'dark' : 'light')
const current = (): Theme => saved ?? systemTheme()

function apply() {
  const root = document.documentElement
  if (saved) root.dataset.theme = saved
  else delete root.dataset.theme
  // keep the browser bar in step with the page
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    const forDark = (m.media || '').includes('dark')
    m.content = barColor[saved ?? (forDark ? 'dark' : 'light')]
  })
}

function emit() {
  listeners.forEach((l) => l())
}

media?.addEventListener('change', () => {
  apply()
  emit()
})

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useTheme() {
  return useSyncExternalStore(subscribe, current, () => 'light' as Theme)
}

/** Flips the mode. With `from` (a point on screen) the new mode spreads out from there as a circle. */
export function toggleTheme(from?: { x: number; y: number }) {
  const next: Theme = current() === 'dark' ? 'light' : 'dark'
  const run = () => {
    saved = next === systemTheme() ? null : next
    try {
      if (saved) localStorage.setItem(KEY, saved)
      else localStorage.removeItem(KEY)
    } catch {
      /* storage unavailable */
    }
    apply()
    emit()
  }

  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
  if (!from || !doc.startViewTransition || prefersReducedMotion()) {
    run()
    return
  }
  const { x, y } = from
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  doc
    .startViewTransition(run)
    .ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
    .catch(() => {})
}
