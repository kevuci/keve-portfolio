import { useEffect, useState } from 'react'
import { animate, motion, useReducedMotion } from 'motion/react'
import { useLang } from '../lib/i18n'
import { Handle, Selection, easeOut } from './ui'

/* Frame geometry, in % of the canvas (canvas aspect 1 : 1.05) */
const F = { left: 14, top: 11, width: 72 }
const frameBottom = F.top + F.width / 1.05

const chipPos = [
  { left: '64%', top: '3.5%' },
  { left: '0%', top: '34%' },
  { left: '4%', top: '68%' },
  { right: '0%', top: '54%' },
]

const cursorPath = {
  left: ['60%', '78%', '46%', '22%', '60%'],
  top: ['34%', '58%', '72%', '40%', '34%'],
}

function useCount(to: number, run: boolean, delay: number) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!run) return
    const c = animate(0, to, { duration: 1.4, delay, ease: easeOut, onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [to, run, delay])
  return v
}

export function HeroCanvas({ ready }: { ready: boolean }) {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const size = useCount(480, ready, 1.6)

  const guide = (horizontal: boolean) =>
    horizontal
      ? 'h-px bg-[repeating-linear-gradient(90deg,var(--accent)_0_5px,transparent_5px_10px)]'
      : 'w-px bg-[repeating-linear-gradient(180deg,var(--accent)_0_5px,transparent_5px_10px)]'

  return (
    <figure className="relative mx-auto w-full max-w-[540px] lg:max-w-none" aria-label={t.hero.mapLabel}>
      <div className="relative overflow-hidden lg:overflow-visible" style={{ aspectRatio: '1 / 1.05' }}>
        {/* smart guides */}
        {[F.top, frameBottom].map((y, i) => (
          <motion.span
            key={`h${i}`}
            aria-hidden
            className={`absolute left-[-6%] right-0 opacity-50 lg:right-[-50vw] ${guide(true)}`}
            style={{ top: `${y}%` }}
            initial={{ scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : {}}
            transition={{ duration: 1.4, delay: 1.5 + i * 0.1, ease: easeOut }}
          />
        ))}
        {[F.left, F.left + F.width].map((x, i) => (
          <motion.span
            key={`v${i}`}
            aria-hidden
            className={`absolute bottom-[-4%] top-[-8%] opacity-50 ${guide(false)}`}
            style={{ left: `${x}%` }}
            initial={{ scaleY: 0 }}
            animate={ready ? { scaleY: 1 } : {}}
            transition={{ duration: 1.4, delay: 1.6 + i * 0.1, ease: easeOut }}
          />
        ))}

        {/* the frame */}
        <div className="absolute" style={{ left: `${F.left}%`, top: `${F.top}%`, width: `${F.width}%`, aspectRatio: '1 / 1' }}>
          <motion.span
            className="absolute bottom-full left-0 mb-2 text-[12px] font-semibold text-muted"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: 1.2 }}
          >
            keve.jpg
          </motion.span>
          <motion.div
            className="group h-full w-full overflow-hidden bg-bg2"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={ready ? { clipPath: 'inset(0% 0 0 0)' } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          >
            <picture>
              <source srcSet="./keve.webp" type="image/webp" />
              <img
                draggable={false}
                src="./keve.jpg"
                alt={t.hero.photoAlt}
                width={480}
                height={480}
                fetchPriority="high"
                className="h-full w-full scale-[1.06] object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.12] group-hover:grayscale-0"
              />
            </picture>
          </motion.div>
          {ready && <Selection handles={8} delay={0.7} handleSize={10} instant={!!reduced} />}
          <motion.span
            className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-[5px] bg-accent px-2 py-0.5 text-[12px] font-bold tabular-nums text-white"
            initial={{ opacity: 0, y: -6 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.6, duration: 0.4 }}
          >
            {size} × {size}
          </motion.span>
        </div>

        {/* floating tags */}
        {t.hero.chips.map((c, i) => (
          <motion.div
            key={c}
            className="absolute"
            style={chipPos[i]}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 2 + i * 0.12, type: 'spring', stiffness: 300, damping: 20 }}
          >
            <motion.span
              className="flex items-center gap-2 whitespace-nowrap rounded-full border border-rule bg-card px-3 py-1.5 text-[13px] font-semibold shadow-[0_10px_28px_-14px_rgba(0,0,0,.35)]"
              animate={reduced ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 4 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
            >
              <Handle filled size={7} />
              {c}
            </motion.span>
          </motion.div>
        ))}

        {/* a collaborator's cursor wandering over the canvas */}
        {ready && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute z-10"
            initial={{ opacity: 0, left: cursorPath.left[0], top: cursorPath.top[0] }}
            animate={
              reduced
                ? { opacity: 1 }
                : { opacity: 1, left: cursorPath.left, top: cursorPath.top }
            }
            transition={{
              opacity: { delay: 2.4, duration: 0.4 },
              left: { delay: 2.4, duration: 16, repeat: Infinity, ease: 'easeInOut' },
              top: { delay: 2.4, duration: 16, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <svg width="22" height="24" viewBox="0 0 22 24" className="drop-shadow-sm">
              <path d="M3 2 L3 19 L8 14.5 L11.5 21.5 L14.5 20 L11 13 L18 13 Z" fill="var(--accent)" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            <span className="absolute left-[15px] top-[19px] rounded-[6px] rounded-tl-none bg-accent px-2 py-0.5 text-[12px] font-bold text-white">Keve</span>
          </motion.div>
        )}
      </div>
    </figure>
  )
}
