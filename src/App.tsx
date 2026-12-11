import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { LangProvider } from './lib/i18n'
import { initSmoothScroll, prefersReducedMotion, scrollToId } from './lib/scroll'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Service } from './components/Service'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Education } from './components/Education'
import { Contact } from './components/Contact'
import { Preloader } from './components/Preloader'
import { Cursor } from './components/Cursor'
import { BackToTop } from './components/BackToTop'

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

  useEffect(() => initSmoothScroll(), [])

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
        <Nav />
        <main id="main">
          <Hero ready={ready} />
          <About />
          <Service />
          <Experience />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
        <BackToTop />
      </MotionConfig>
    </LangProvider>
  )
}
