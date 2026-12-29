import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import '../index.css'
import { LangProvider } from '../lib/i18n'
import { Guide } from './Guide'

const title = { en: 'Bootler guide', hu: 'Bootler útmutató' }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider title={title}>
      <MotionConfig reducedMotion="user">
        <Guide />
      </MotionConfig>
    </LangProvider>
  </StrictMode>,
)
