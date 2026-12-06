import { useEffect, useState } from 'react'
import { AnimatePresence, animate, motion } from 'motion/react'
import { useLang } from '../lib/i18n'
import { lockScroll } from '../lib/scroll'
import { Selection } from './ui'

/** Curtain: the name gets "selected", a thin bar fills, then it lifts. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const { t, lang } = useLang()
  const [show, setShow] = useState(true)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    lockScroll(true)
    const c = animate(0, 100, { duration: 1.6, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setPct(Math.round(v)) })
    const id = setTimeout(() => {
      setShow(false)
      onDone()
    }, 1900)
    return () => {
      c.stop()
      clearTimeout(id)
    }
  }, [onDone])

  return (
    <AnimatePresence onExitComplete={() => lockScroll(false)}>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-band text-band-ink"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="flex w-[260px] flex-col items-center">
            <motion.p
              className="relative px-5 py-3 text-[26px] font-extrabold tracking-[-0.02em]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Selection delay={0.1} fill="var(--band)" handleSize={8} />
              {lang === 'hu' ? 'Tóth Keve Máté' : 'Keve Máté Tóth'}
            </motion.p>
            <div className="mt-10 h-px w-full bg-band-rule">
              <motion.div
                className="h-px origin-left bg-band-ink"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
            <div className="mt-3 flex w-full justify-between text-[13px] font-semibold text-band-muted">
              <span>{t.preloader}</span>
              <span className="tabular-nums text-band-ink">{pct}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
