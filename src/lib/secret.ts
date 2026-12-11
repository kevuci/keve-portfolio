import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import { jumpTo, prefersReducedMotion } from './scroll'

/*
  The hidden back side of the site.
  Five quick taps on the hero portrait (or typing “keve”) flip the whole page over like a card,
  and a separate, much louder personal page is on the back. It is its own chunk, loaded only when needed.
  The address gets #hatoldal, so the browser's Back button flips it back and the link can be shared.
*/

export const SECRET_HASH = '#hatoldal'
export const loadSecret = () => import('../secret/Secret')

let open = false
let busy = false
let savedY = 0
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export const useSecretOpen = () => useSyncExternalStore(subscribe, () => open, () => false)

type VTDoc = Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } }

async function swap(next: boolean, animated: boolean) {
  if (busy || next === open) return
  busy = true
  try {
    if (next) await loadSecret().catch(() => {})
    const root = document.documentElement
    const update = () => {
      if (next) savedY = window.scrollY
      flushSync(() => {
        open = next
        emit()
      })
      root.classList.toggle('secret-on', next)
      jumpTo(next ? 0 : savedY)
    }
    const doc = document as VTDoc
    if (!animated || !doc.startViewTransition || prefersReducedMotion()) {
      update()
      return
    }
    const cls = next ? 'vt-flip' : 'vt-flip-back'
    root.classList.add(cls)
    try {
      await doc.startViewTransition(update).finished
    } catch {
      /* skipped transitions still run the update */
    } finally {
      root.classList.remove(cls)
    }
  } finally {
    busy = false
  }
}

export function openSecret() {
  if (open || busy) return
  try {
    if (location.hash !== SECRET_HASH) history.pushState({ kt: 'secret' }, '', SECRET_HASH)
  } catch {
    /* sandboxed frames may refuse */
  }
  void swap(true, true)
}

export function closeSecret() {
  if (!open || busy) return
  if ((history.state as { kt?: string } | null)?.kt === 'secret') {
    history.back() // popstate flips it back
    return
  }
  try {
    history.replaceState(null, '', location.pathname + location.search)
  } catch {
    /* ignore */
  }
  void swap(false, true)
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    const want = location.hash === SECRET_HASH
    if (want !== open) void swap(want, true)
  })
}

/** Opens the back side straight away when the page is loaded with #hatoldal. */
export function openSecretFromUrl() {
  if (location.hash === SECRET_HASH) void swap(true, false)
}
