import { Fragment, useEffect, useRef, type ReactNode } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type Variants,
} from 'motion/react'

export const ease = [0.16, 1, 0.3, 1] as const
const wrap = (min: number, max: number, v: number) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/* ---------- text ---------- */

const parent = (stagger: number, delay: number): Variants => ({
  h: {},
  s: { transition: { staggerChildren: stagger, delayChildren: delay } },
})
const char: Variants = {
  h: { y: '115%', rotate: 10, opacity: 0 },
  s: { y: '0%', rotate: 0, opacity: 1, transition: { duration: 0.85, ease } },
}

/**
 * Letters fly up into place one after another, words never break apart.
 * With `play` the caller decides when (e.g. after the code is accepted), otherwise it runs when scrolled into view.
 */
export function Kinetic({
  text,
  className,
  delay = 0,
  stagger = 0.028,
  play,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  play?: boolean
}) {
  const words = text.split(' ')
  const trigger = play === undefined ? { whileInView: 's', viewport: { once: true, margin: '0px 0px -8% 0px' } } : { animate: play ? 's' : 'h' }
  return (
    <motion.span className={className} variants={parent(stagger, delay)} initial="h" {...trigger}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, wi) => (
          <Fragment key={wi}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(w).map((c, ci) => (
                <span key={ci} className="-mb-[0.1em] -mt-[0.28em] inline-block overflow-hidden pb-[0.1em] pt-[0.28em] align-bottom">
                  <motion.span className="inline-block origin-bottom-left" variants={char}>
                    {c}
                  </motion.span>
                </span>
              ))}
            </span>
            {/* the space sits between the words, not inside them, so it is never swallowed */}
            {wi < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </motion.span>
  )
}

/* ---------- scroll speed ---------- */

/** Smoothed scroll speed in px/s (signed). */
export function useScrollSpeed() {
  const { scrollY } = useScroll()
  return useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
}

/* ---------- marquee that speeds up, turns and leans with the scroll ---------- */

export function VelocityMarquee({
  items,
  speed = 3,
  className = '',
  itemClassName = '',
  separator = '←',
}: {
  items: string[]
  speed?: number
  className?: string
  itemClassName?: string
  separator?: ReactNode
}) {
  const reduced = useReducedMotion()
  const baseX = useMotionValue(0)
  const velocity = useScrollSpeed()
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false })
  const skew = useTransform(velocity, [-2500, 2500], [10, -10])
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)
  const dir = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduced) return
    let move = dir.current * -speed * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * move * Math.abs(f)
    baseX.set(baseX.get() + move)
  })

  const row = [...items, ...items]
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div className="flex w-max" style={{ x, skewX: reduced ? 0 : skew }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {row.map((it, i) => (
              <span key={i} className={`flex items-center ${itemClassName}`}>
                {it}
                <span className="mx-[0.5em] inline-block opacity-50">{separator}</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/* ---------- media ---------- */

/** A silent looping clip that only plays while it is on screen. */
export function VideoLoop({ src, poster, className, label }: { src: string; poster?: string; className?: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    if (reduced) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.12 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduced])
  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      disablePictureInPicture
    />
  )
}
