import Lenis from 'lenis'

let lenis: Lenis | null = null

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initSmoothScroll() {
  if (prefersReducedMotion()) return () => {}
  lenis = new Lenis({ duration: 1.15, smoothWheel: true })
  let id = 0
  const raf = (time: number) => {
    lenis?.raf(time)
    id = requestAnimationFrame(raf)
  }
  id = requestAnimationFrame(raf)
  return () => {
    cancelAnimationFrame(id)
    lenis?.destroy()
    lenis = null
  }
}

export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop()
  else lenis?.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

export function scrollToId(id: string) {
  const target = id === 'top' ? 0 : document.getElementById(id)
  if (target === null) return
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4 })
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  } else {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  try {
    history.replaceState(null, '', id === 'top' ? location.pathname + location.search : `#${id}`)
  } catch {
    /* sandboxed frames may refuse */
  }
}

/** Jumps to a position at once (no smooth scroll), after the page height has changed. */
export function jumpTo(y: number) {
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(y, { immediate: true, force: true })
  }
  window.scrollTo(0, y)
}

/** Smooth-scrolls to an element without touching the address bar. */
export function scrollToElement(el: HTMLElement, offset = 0) {
  if (lenis) lenis.scrollTo(el, { duration: 1.4, offset })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}
