import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { LangProvider } from './lib/i18n'
import { initSmoothScroll, prefersReducedMotion, scrollToId } from './lib/scroll'
import { loadSecret, openSecret, openSecretFromUrl, useSecretOpen } from './lib/secret'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Service } from './components/Service'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Nashor } from './components/Nashor'
import { Bootler } from './components/Bootler'
import { Education } from './components/Education'
import { Contact } from './components/Contact'
import { Preloader } from './components/Preloader'
import { Cursor } from './components/Cursor'
import { BackToTop } from './components/BackToTop'

const Secret = lazy(() => loadSecret().then((m) => ({ default: m.Secret })))

function seenIntro() {
  try {
    return sessionStorage.getItem('kt-intro') === '1'
  } catch {
    return false
  }
}

export default function App() {
  const [skipIntro] = useState(() => prefersReducedMotion() || seenIntro() || !!location.hash)
  const [ready, setReady] = useState(skipIntro)

  const secret = useSecretOpen()

  useEffect(() => initSmoothScroll(), [])
  useEffect(() => openSecretFromUrl(), [])

  // secret: typing “keve” anywhere on the page also flips it over
  useEffect(() => {
    let typed = ''
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      if (e.metaKey || e.ctrlKey || e.altKey || el?.closest('input, textarea, [contenteditable]')) return
      typed = (typed + e.key.toLowerCase()).slice(-4)
      if (typed === 'keve') {
        typed = ''
        openSecret()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      sessionStorage.setItem('kt-intro', '1')
    } catch {
      /* ignore */
    }
    const id = location.hash.slice(1)
    if (id && document.getElementById(id)) setTimeout(() => scrollToId(id), 300)
  }, [ready])

  const done = useCallback(() => setReady(true), [])

  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        {!skipIntro && <Preloader onDone={done} />}
        <Cursor />
        {/* the front stays mounted while the back side is open, so it comes back exactly as it was left */}
        <div hidden={secret}>
          <Nav />
          <main id="main">
            <Hero ready={ready} />
            <About />
            <Service />
            <Experience />
            <Skills />
            <Projects />
            <Nashor />
            <Bootler />
            <Education />
            <Contact />
          </main>
          <BackToTop />
        </div>
        {secret && (
          <Suspense fallback={null}>
            <Secret />
          </Suspense>
        )}
      </MotionConfig>
    </LangProvider>
  )
}
