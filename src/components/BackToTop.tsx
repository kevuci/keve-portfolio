import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { scrollToId } from '../lib/scroll'

/** Floating button with a ring that fills as you read. */
export function BackToTop() {
  const { t } = useLang()
  const { scrollY, scrollYProgress } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > window.innerHeight * 0.9))
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => scrollToId('top')}
          aria-label={t.footer.top}
          className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-ink text-bg shadow-lg sm:bottom-8 sm:right-8"
          initial={{ opacity: 0, scale: 0.4, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 20 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 380, damping: 24 }}
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56" aria-hidden>
            <circle cx="28" cy="28" r="25" fill="none" stroke="color-mix(in srgb, var(--bg) 25%, transparent)" strokeWidth="3" />
            <motion.circle cx="28" cy="28" r="25" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp size={20} strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
