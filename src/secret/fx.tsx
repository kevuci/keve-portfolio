import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type PointerEvent } from 'react'
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type Variants,
} from 'motion/react'
import { useFinePointer } from '../lib/hooks'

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

/** Letters fly up into place one after another, words never break apart. */
export function Kinetic({
  text,
  className,
  delay = 0,
  stagger = 0.028,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
}) {
  const words = text.split(' ')
  return (
    <motion.span
      className={className}
      variants={parent(stagger, delay)}
      initial="h"
      whileInView="s"
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, wi) => (
          <span key={wi} className="inline-block whitespace-nowrap">
            {Array.from(w).map((c, ci) => (
              <span key={ci} className="-mb-[0.1em] -mt-[0.28em] inline-block overflow-hidden pb-[0.1em] pt-[0.28em] align-bottom">
                <motion.span className="inline-block origin-bottom-left" variants={char}>
                  {c}
                </motion.span>
              </span>
            ))}
            {wi < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </motion.span>
  )
}

/* ---------- marquee that speeds up, turns and leans with the scroll ---------- */

export function VelocityMarquee({
  items,
  speed = 3,
  className = '',
  itemClassName = '',
  separator = '✦',
}: {
  items: string[]
  speed?: number
  className?: string
  itemClassName?: string
  separator?: ReactNode
}) {
  const reduced = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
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
                <span className="mx-[0.6em] inline-block opacity-80">{separator}</span>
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

/** Image that drifts against the scroll and un-crops as it comes in. */
export function ParallaxImg({
  src,
  alt,
  className = '',
  imgClassName = '',
  amount = 12,
  eager = false,
  radius = 0,
  style,
  children,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  amount?: number
  eager?: boolean
  radius?: number
  style?: CSSProperties
  children?: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={style}
      initial={{ clipPath: `inset(18% 8% 18% 8% round ${Math.max(40, radius)}px)` }}
      whileInView={{ clipPath: `inset(0% 0% 0% 0% round ${radius}px)` }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.3, ease }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        style={{ y, scale: 1 + amount / 50 }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {children}
    </motion.div>
  )
}

/* ---------- holographic tilt card ---------- */

export function HoloCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const fine = useFinePointer()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [10, -10]), { stiffness: 160, damping: 16 })
  const ry = useSpring(useTransform(px, [0, 1], [-12, 12]), { stiffness: 160, damping: 16 })
  const hx = useTransform(px, (v) => `${v * 100}%`)
  const hy = useTransform(py, (v) => `${v * 100}%`)
  const glare = useTransform([px, py] as const, ([x, y]: number[]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.45), transparent 45%)`)

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine) return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const leave = () => {
    animate(px, 0.5, { duration: 0.6 })
    animate(py, 0.5, { duration: 0.6 })
  }

  return (
    <div className={`[perspective:1200px] ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <motion.div className="relative h-full w-full overflow-hidden rounded-[28px]" style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}>
        {children}
        <motion.div aria-hidden className="s-holo pointer-events-none absolute inset-0" style={{ '--hx': hx, '--hy': hy } as unknown as CSSProperties} />
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-overlay" style={{ background: glare }} />
      </motion.div>
    </div>
  )
}

/* ---------- counters & gauges ---------- */

export function useCountIn(to: number, from = 0, duration = 1.8, delay = 0) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [v, setV] = useState(from)
  useEffect(() => {
    if (!inView) return
    const c = animate(from, to, { duration, delay, ease, onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to, from, duration, delay])
  return [ref, v] as const
}

export function Count({ to, from = 0, suffix = '', prefix = '', delay = 0 }: { to: number; from?: number; suffix?: string; prefix?: string; delay?: number }) {
  const [ref, v] = useCountIn(to, from, 1.8, delay)
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {v}
      {suffix}
    </span>
  )
}

const G = { cx: 160, cy: 160, r: 128, a0: 150, sweep: 240, max: 160 }
const pt = (deg: number, r = G.r) => {
  const a = (deg * Math.PI) / 180
  return [G.cx + r * Math.cos(a), G.cy + r * Math.sin(a)] as const
}
const angleOf = (v: number) => G.a0 + (G.sweep * v) / G.max
const arc = (v0: number, v1: number, r = G.r) => {
  const [x0, y0] = pt(angleOf(v0), r)
  const [x1, y1] = pt(angleOf(v1), r)
  const large = angleOf(v1) - angleOf(v0) > 180 ? 1 : 0
  return `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`
}

/** Tachometer-style dial: the needle sweeps up to the current horsepower, the stock figure is marked. */
export function HorsepowerGauge({ stock, now, labels }: { stock: number; now: number; labels: { hp: string; stock: string; now: string } }) {
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const reduced = useReducedMotion()
  const val = useMotionValue(0)
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduced) {
      val.set(now)
      setShown(now)
      return
    }
    const c = animate(val, [0, G.max, now], { duration: 2.6, times: [0, 0.45, 1], ease: ['easeIn', ease], onUpdate: (v) => setShown(Math.round(v)) })
    return () => c.stop()
  }, [inView, now, reduced, val])
  const nx = useTransform(val, (v) => pt(angleOf(v), G.r - 26)[0])
  const ny = useTransform(val, (v) => pt(angleOf(v), G.r - 26)[1])
  const progress = useTransform(val, (v) => v / G.max)
  const ticks = Array.from({ length: G.max / 10 + 1 }, (_, i) => i * 10)
  const [sx, sy] = pt(angleOf(stock), G.r + 16)

  return (
    <svg ref={ref} viewBox="-20 0 360 300" className="w-full max-w-[460px]" role="img" aria-label={`${stock} → ${now} ${labels.hp}`}>
      <defs>
        <linearGradient id="hp-grad" x1="0" x2="1">
          <stop offset="0" stopColor="#ff2d95" />
          <stop offset="0.6" stopColor="#ff6a1a" />
          <stop offset="1" stopColor="#ffd60a" />
        </linearGradient>
        <filter id="hp-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d={arc(0, G.max)} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="18" strokeLinecap="round" />
      <motion.path d={arc(0, G.max)} fill="none" stroke="url(#hp-grad)" strokeWidth="18" strokeLinecap="round" style={{ pathLength: progress }} filter="url(#hp-glow)" />
      {ticks.map((v) => {
        const [x0, y0] = pt(angleOf(v), G.r - 22)
        const [x1, y1] = pt(angleOf(v), G.r - (v % 20 === 0 ? 38 : 30))
        const [lx, ly] = pt(angleOf(v), G.r - 54)
        return (
          <g key={v}>
            <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={v >= 130 ? '#ff2d55' : 'rgba(255,255,255,.55)'} strokeWidth={v % 20 === 0 ? 3 : 1.5} />
            {v % 40 === 0 && (
              <text x={lx} y={ly + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="rgba(255,255,255,.6)">
                {v}
              </text>
            )}
          </g>
        )
      })}
      {/* stock marker */}
      <line x1={pt(angleOf(stock), G.r - 12)[0]} y1={pt(angleOf(stock), G.r - 12)[1]} x2={pt(angleOf(stock), G.r + 10)[0]} y2={pt(angleOf(stock), G.r + 10)[1]} stroke="#fff" strokeWidth="3" />
      <text x={sx + 2} y={sy - 4} fontSize="13" fontWeight="800" fill="rgba(255,255,255,.8)">
        {stock}
      </text>
      {/* needle */}
      <motion.line x1={G.cx} y1={G.cy} x2={nx} y2={ny} stroke="#fff" strokeWidth="5" strokeLinecap="round" filter="url(#hp-glow)" />
      <circle cx={G.cx} cy={G.cy} r="13" fill="#07050d" stroke="#fff" strokeWidth="4" />
      <text x={G.cx} y={G.cy + 74} textAnchor="middle" className="s-display" fontSize="64" fill="#fff">
        {shown}
      </text>
      <text x={G.cx} y={G.cy + 100} textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffd60a" letterSpacing="3">
        {labels.hp.toUpperCase()} · {labels.now.toUpperCase()}
      </text>
    </svg>
  )
}

/* ---------- little things ---------- */

/** Spinning circular text badge. */
export function RingText({ text, className = '', size = 150 }: { text: string; className?: string; size?: number }) {
  const id = useRef(`ring-${Math.random().toString(36).slice(2, 8)}`).current
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={`s-spin ${className}`} aria-hidden>
      <defs>
        <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text fontSize="17" fontWeight="800" letterSpacing="4.2" fill="currentColor">
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
    </svg>
  )
}
