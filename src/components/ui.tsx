import { useEffect, useRef, useState, type ReactNode, type PointerEvent, type CSSProperties } from 'react'
import { animate, motion, useInView, useMotionValue, useSpring, useTransform, type Variants } from 'motion/react'
import { useFinePointer } from '../lib/hooks'

export const easeOut = [0.16, 1, 0.3, 1] as const

/** Fades and lifts its children in when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'li' | 'p'
}) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease: easeOut, delay }}
    >
      {children}
    </Comp>
  )
}

const wordParent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } }
const wordChild: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: easeOut } },
}

/** Heading whose words rise out of a mask one after another. */
export function SplitHeading({ text, className, as = 'h2' }: { text: string; className?: string; as?: 'h1' | 'h2' | 'h3' }) {
  const Tag = motion[as]
  return (
    <Tag
      key={text}
      className={className}
      variants={wordParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span className="inline-block" variants={wordChild}>
              {w}
              {' '}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  )
}

/** Pulls its child gently toward the pointer. */
export function Magnetic({ children, strength = 0.3, className }: { children: ReactNode; strength?: number; className?: string }) {
  const fine = useFinePointer()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const leave = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div className={className ?? 'inline-block'} style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </motion.div>
  )
}

/** Counts up from 0 when scrolled into view. */
export function Counter({ to, suffix = '', prefix = '' }: { to: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 1.8, ease: easeOut, onUpdate: (v) => setVal(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {val}
      {suffix}
    </span>
  )
}

/** Card that tilts toward the pointer and shows a soft spotlight. */
export function TiltCard({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const fine = useFinePointer()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [4, -4]), { stiffness: 180, damping: 18 })
  const ry = useSpring(useTransform(px, [0, 1], [-5, 5]), { stiffness: 180, damping: 18 })
  const spot = useTransform(
    [px, py] as const,
    ([x, y]: number[]) =>
      `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, color-mix(in srgb, var(--accent) 9%, transparent), transparent 60%)`,
  )
  const [hover, setHover] = useState(false)
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const leave = () => {
    px.set(0.5)
    py.set(0.5)
    setHover(false)
  }
  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        className={`relative h-full ${className ?? ''}`}
        style={fine ? { ...style, rotateX: rx, rotateY: ry, backfaceVisibility: 'hidden' } : style}
        onPointerMove={fine ? move : undefined}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={leave}
        data-hover={hover || undefined}
      >
        {fine && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{ background: spot, opacity: hover ? 1 : 0 }}
          />
        )}
        {children}
      </motion.div>
    </div>
  )
}

/** Small square handle, as on a selected frame in a design tool. */
export function Handle({ filled = false, size = 10, className = '' }: { filled?: boolean; size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 border-[1.5px] border-accent ${filled ? 'bg-accent' : 'bg-bg'} ${className}`}
      style={{ width: size, height: size }}
    />
  )
}

const corners = [
  { left: 0, top: 0 },
  { left: '100%', top: 0 },
  { left: '100%', top: '100%' },
  { left: 0, top: '100%' },
]
const sides = [
  { left: '50%', top: 0 },
  { left: '100%', top: '50%' },
  { left: '50%', top: '100%' },
  { left: 0, top: '50%' },
]

/** Selection frame with handles. Draws itself in clockwise when `show` turns true. */
export function Selection({
  show = true,
  delay = 0,
  handles = 4,
  fill = 'var(--bg)',
  handleSize = 9,
  instant = false,
  className = '',
}: {
  show?: boolean
  delay?: number
  handles?: 4 | 8
  fill?: string
  handleSize?: number
  instant?: boolean
  className?: string
}) {
  const t = (i: number) => ({ duration: instant ? 0 : 0.45, delay: instant ? 0 : delay + i * 0.4, ease: [0.65, 0, 0.35, 1] as const })
  const edge = 'absolute bg-accent'
  const pts = handles === 8 ? [...corners, ...sides] : corners
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <motion.span className={`${edge} left-0 right-0 top-0 h-[1.5px] origin-left`} initial={{ scaleX: 0 }} animate={{ scaleX: show ? 1 : 0 }} transition={t(0)} />
      <motion.span className={`${edge} bottom-0 right-0 top-0 w-[1.5px] origin-top`} initial={{ scaleY: 0 }} animate={{ scaleY: show ? 1 : 0 }} transition={t(1)} />
      <motion.span className={`${edge} bottom-0 left-0 right-0 h-[1.5px] origin-right`} initial={{ scaleX: 0 }} animate={{ scaleX: show ? 1 : 0 }} transition={t(2)} />
      <motion.span className={`${edge} bottom-0 left-0 top-0 w-[1.5px] origin-bottom`} initial={{ scaleY: 0 }} animate={{ scaleY: show ? 1 : 0 }} transition={t(3)} />
      {pts.map((p, i) => (
        <motion.span
          key={i}
          className="absolute border-[1.5px] border-accent"
          style={{ ...p, width: handleSize, height: handleSize, background: fill, x: '-50%', y: '-50%' }}
          initial={{ scale: 0 }}
          animate={{ scale: show ? 1 : 0 }}
          transition={instant ? { duration: 0 } : { delay: delay + 1.5 + i * 0.05, type: 'spring', stiffness: 500, damping: 20 }}
        />
      ))}
    </span>
  )
}

/** Section heading: small label, word-by-word title and optional intro. */
export function SectionHead({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <header className="mb-12 max-w-3xl sm:mb-16">
      <Reveal className="mb-5 flex items-center gap-3" y={12}>
        <Handle filled size={9} />
        <span className="text-[15px] font-semibold text-accent">{label}</span>
      </Reveal>
      <SplitHeading text={title} className="text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.05] tracking-[-0.025em]" />
      {intro && (
        <Reveal delay={0.15} className="mt-5 max-w-2xl text-[17px] text-muted">
          {intro}
        </Reveal>
      )}
    </header>
  )
}

export function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}
