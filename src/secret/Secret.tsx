import '@fontsource-variable/archivo/standard.css'
import './secret.css'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowLeft, Check, RotateCcw } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { closeSecret } from '../lib/secret'
import { scrollToElement } from '../lib/scroll'
import { useActiveSection, useFinePointer } from '../lib/hooks'
import { secretContent, type SecretDict } from './content'
import { Count, HoloCard, HorsepowerGauge, Kinetic, ParallaxImg, RingText, VelocityMarquee, VideoLoop, ease } from './fx'

import motoLean from './media/moto-lean.webp'
import motoSit from './media/moto-sit.webp'
import motoCorner from './media/moto-corner.webp'
import speedo from './media/speedo.webp'
import gymPortrait from './media/gym-portrait.webp'
import challenger from './media/challenger.webp'
import fanart from './media/fanart.webp'
import setupEvolution from './media/setup-evolution.webp'
import deskWide from './media/desk-wide.webp'
import pcCool from './media/pc-cool.webp'
import pcHot from './media/pc-hot.webp'
import boxMp4 from './media/box.mp4'
import boxPoster from './media/box-poster.webp'
import festivalMp4 from './media/festival.mp4'
import festivalPoster from './media/festival-poster.webp'
import deskLiveMp4 from './media/desk-live.mp4'
import deskLivePoster from './media/desk-live-poster.webp'

const CHAPTERS = ['s-sport', 's-gym', 's-moto', 's-gaming', 's-setup', 's-hobby'] as const

const goTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) scrollToElement(el, id === 's-top' ? 0 : -64)
}

export function Secret() {
  const { lang } = useLang()
  const t = secretContent[lang]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSecret()
    }
    window.addEventListener('keydown', onKey)
    const metas = [...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')]
    const prev = metas.map((m) => m.content)
    metas.forEach((m) => (m.content = '#07050d'))
    return () => {
      window.removeEventListener('keydown', onKey)
      metas.forEach((m, i) => (m.content = prev[i]))
    }
  }, [])

  return (
    <div className="secret">
      <div aria-hidden className="s-grain" />
      <PointerGlow />
      <TopBar t={t} />
      <main>
        <Hero t={t} />
        <Sport t={t} />
        <Gym t={t} />
        <Moto t={t} />
        <Gaming t={t} />
        <Setup t={t} />
        <Hobby t={t} />
        <Outro t={t} />
      </main>
    </div>
  )
}

/* ---------------------------------------------------------------- chrome */

function TopBar({ t }: { t: SecretDict }) {
  const { lang, setLang } = useLang()
  const active = useActiveSection(CHAPTERS)
  const { scrollYProgress, scrollY } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 26 })
  const bg = useTransform(scrollY, [0, 160], ['rgba(7,5,13,0)', 'rgba(7,5,13,0.78)'])

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 backdrop-blur-md"
      style={{ backgroundColor: bg }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 0.9, ease }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-[max(4vw,16px)]">
        <button type="button" onClick={() => goTo('s-top')} className="flex min-w-0 items-baseline gap-1.5">
          <span className="text-[19px] font-black tracking-[-0.04em] sm:text-[21px]">tothkevemate</span>
          <span className="hidden text-[13px] font-semibold text-white/45 sm:inline">{t.brandPath}</span>
        </button>

        <nav className="mx-auto hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 xl:flex">
          {t.chapters.map((c, i) => (
            <button key={c.id} type="button" onClick={() => goTo(c.id)} className="relative rounded-full px-4 py-1.5 text-[13px] font-bold">
              {active === c.id && <motion.span layoutId="s-chip" className="s-grad-bg absolute inset-0 rounded-full" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span className={`relative transition-colors ${active === c.id ? 'text-black' : 'text-white/70 hover:text-white'}`}>
                <span className="mr-1.5 opacity-60">0{i + 1}</span>
                {c.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
          <div className="flex rounded-full border border-white/15 p-0.5 text-[12px] font-extrabold">
            {(['hu', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`min-h-8 min-w-9 rounded-full px-2 uppercase transition-colors ${lang === l ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={closeSecret}
            className="group flex h-10 items-center gap-2 rounded-full bg-white pl-3 pr-4 text-[14px] font-extrabold text-black transition-transform hover:scale-[1.04] active:scale-95"
          >
            <ArrowLeft size={17} strokeWidth={2.6} className="transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">{t.back}</span>
            <span className="sm:hidden">{t.backShort}</span>
            <kbd className="ml-0.5 hidden rounded-md border border-black/15 px-1.5 text-[11px] font-bold text-black/50 md:inline">Esc</kbd>
          </button>
        </div>
      </div>
      <motion.div className="s-grad-bg h-[3px] origin-left" style={{ scaleX: bar }} />
    </motion.header>
  )
}

function PointerGlow() {
  const fine = useFinePointer()
  const x = useMotionValue(-600)
  const y = useMotionValue(-600)
  const sx = useSpring(x, { stiffness: 80, damping: 20 })
  const sy = useSpring(y, { stiffness: 80, damping: 20 })
  useEffect(() => {
    if (!fine) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [fine, x, y])
  if (!fine) return null
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 mix-blend-screen"
      style={{ x: sx, y: sy, background: 'radial-gradient(circle, rgba(255,45,149,.6), rgba(168,85,247,.28) 40%, transparent 70%)' }}
    />
  )
}

function ChapterHead({ n, label, title, intro, accent }: { n: string; label: string; title: string; intro?: string; accent: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [90, -90])
  const rot = useTransform(scrollYProgress, [0, 1], [-6, 6])
  return (
    <div ref={ref} className="relative">
      <motion.span
        aria-hidden
        style={{ y, rotate: rot, color: accent }}
        className="s-display s-outline-thin pointer-events-none absolute -top-[0.3em] right-0 text-[clamp(130px,24vw,360px)] opacity-25 sm:opacity-40"
      >
        {n}
      </motion.span>
      <motion.span
        className="s-narrow relative inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] text-black"
        style={{ background: accent }}
        initial={{ opacity: 0, x: -24, rotate: -4 }}
        whileInView={{ opacity: 1, x: 0, rotate: -2 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease }}
      >
        {n} / {label}
      </motion.span>
      <h2 className="s-display relative mt-6 max-w-[15ch] text-[clamp(42px,7.2vw,108px)] leading-[0.94]">
        <Kinetic text={title} />
      </h2>
      {intro && (
        <motion.p
          className="relative mt-6 max-w-[40rem] text-[17px] font-medium leading-relaxed text-white/75 sm:text-[19px]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
        >
          {intro}
        </motion.p>
      )}
    </div>
  )
}

function Band({ items, className, speed, rotate, itemClassName }: { items: string[]; className: string; speed: number; rotate: number; itemClassName?: string }) {
  return (
    <div className={`relative -mx-[6%] w-[112%] py-3 sm:py-4 ${className}`} style={{ rotate: `${rotate}deg` }}>
      <VelocityMarquee items={items} speed={speed} itemClassName={`s-display text-[clamp(26px,4.2vw,56px)] ${itemClassName ?? ''}`} />
    </div>
  )
}

/* ---------------------------------------------------------------- hero */

const stickerStyle = [
  { pos: { top: '7%', left: '-12%' }, rot: -10, bg: '#c8ff00', fg: '#0b0814' },
  { pos: { top: '20%', right: '-13%' }, rot: 8, bg: '#ff2d95', fg: '#fff' },
  { pos: { top: '50%', left: '-14%' }, rot: 6, bg: '#22e1ff', fg: '#0b0814' },
  { pos: { bottom: '25%', right: '-12%' }, rot: -7, bg: '#ffd60a', fg: '#0b0814' },
  { pos: { bottom: '5%', left: '-6%' }, rot: -4, bg: '#a855f7', fg: '#fff' },
  { pos: { top: '-3%', right: '10%' }, rot: 11, bg: '#ff6a1a', fg: '#0b0814' },
] as const

function Hero({ t }: { t: SecretDict }) {
  const { lang } = useLang()
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const cardY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const cardRot = useTransform(scrollYProgress, [0, 1], [-4, -14])
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.82])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])

  return (
    <section id="s-top" ref={ref} className="relative overflow-hidden pt-24 sm:pt-28">
      <div className="s-blobs">
        <span className="s-blob b1" />
        <span className="s-blob b2" />
        <span className="s-blob b3" />
        <span className="s-blob b4" />
      </div>
      <div aria-hidden className="s-floor" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-190px)] max-w-[1320px] items-center gap-12 px-[max(5vw,20px)] pb-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
        <motion.div style={{ y: textY }}>
          <motion.span
            className="s-ring inline-flex rounded-full"
            style={{ '--ring-3': '#c8ff00' } as CSSProperties}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
          >
            <span className="flex items-center gap-2.5 rounded-full bg-[#120c22] px-4 py-2 text-[13px] font-extrabold">
              <span className="s-blink size-2 rounded-full bg-[#c8ff00]" />
              {t.hero.kicker}
            </span>
          </motion.span>

          <h1 key={lang} className="s-display mt-7 text-[clamp(58px,9.4vw,148px)] leading-[0.97]">
            <Kinetic text={t.hero.lines[0]} className="s-outline block" delay={0.8} />
            <Kinetic text={t.hero.lines[1]} className="block" delay={0.95} />
            <motion.span
              className="s-grad-text block pb-[0.06em]"
              initial={{ opacity: 0, scale: 0.6, rotate: -8, filter: 'blur(14px)' }}
              animate={{ opacity: 1, scale: 1, rotate: 0, filter: 'blur(0px)' }}
              transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 1.25 }}
              style={{ transformOrigin: '0% 80%' }}
            >
              {t.hero.lines[2]}
            </motion.span>
          </h1>

          <motion.p
            className="mt-8 max-w-[34rem] text-[17px] font-medium leading-relaxed text-white/80 sm:text-[19px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.45, ease }}
          >
            {t.hero.sub}
          </motion.p>

          <motion.button
            type="button"
            onClick={() => goTo('s-sport')}
            className="mt-10 flex items-center gap-3 text-[13px] font-extrabold uppercase tracking-[0.2em] text-white/70 hover:text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            <span className="relative block h-11 w-[26px] rounded-full border-2 border-white/40">
              <motion.span
                className="absolute left-1/2 top-2 size-[6px] -translate-x-1/2 rounded-full bg-[#c8ff00]"
                animate={reduced ? undefined : { y: [0, 16, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
            {t.hero.scroll}
          </motion.button>
        </motion.div>

        {/* photo card with stickers */}
        <motion.div style={{ y: cardY, rotate: cardRot, scale: cardScale }} className="relative mx-auto w-[min(70vw,420px)]">
          <motion.div
            className="relative aspect-[3/4] overflow-hidden rounded-[34px] border-[3px] border-white/90 shadow-[0_50px_120px_-30px_rgba(255,45,149,.7)]"
            initial={{ opacity: 0, y: 120, rotate: 14, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.85 }}
          >
            <img src={motoLean} alt={t.hero.photoAlt} draggable={false} className="h-full w-full object-cover object-[50%_30%] grayscale" />
            <div aria-hidden className="s-chroma absolute inset-0 opacity-80" />
            <div aria-hidden className="s-scan absolute inset-0 opacity-40" />
          </motion.div>

          <div className="absolute -bottom-14 -right-14 hidden text-[#c8ff00] sm:block">
            <RingText text={lang === 'hu' ? 'HÁTOLDAL ✦ HÁTOLDAL ✦ HÁTOLDAL ✦ ' : 'BACK SIDE ✦ BACK SIDE ✦ BACK SIDE ✦ '} size={150} />
            <span className="s-display absolute inset-0 grid place-items-center text-[34px] text-white">↻</span>
          </div>

          {t.hero.stickers.map((label, i) => {
            const s = stickerStyle[i]
            return (
              <motion.div
                key={label}
                className="absolute z-10"
                style={s.pos as CSSProperties}
                initial={{ opacity: 0, scale: 0, rotate: s.rot - 40 }}
                animate={{ opacity: 1, scale: 1, rotate: s.rot }}
                transition={{ type: 'spring', stiffness: 260, damping: 12, delay: 1.35 + i * 0.09 }}
                drag={fine}
                dragSnapToOrigin
                dragElastic={0.6}
                whileHover={{ scale: 1.14, rotate: -s.rot }}
                whileDrag={{ scale: 1.2, cursor: 'grabbing' }}
              >
                <motion.span
                  className="s-narrow block cursor-grab whitespace-nowrap rounded-full px-3.5 py-2 text-[12px] shadow-[0_14px_30px_-10px_rgba(0,0,0,.6)] sm:text-[13px]"
                  style={{ background: s.bg, color: s.fg }}
                  animate={reduced ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                >
                  {label}
                </motion.span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      <div className="relative z-10 overflow-hidden pb-14 pt-6">
        <Band items={t.ticker} speed={3.2} rotate={-3} className="bg-[#c8ff00] text-[#0b0814]" />
        <Band items={t.ticker2} speed={-2.4} rotate={2} className="s-grad-bg -mt-3 text-[#0b0814]" itemClassName="s-outline" />
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- sport */

const sportBg = [
  'linear-gradient(135deg,#06244a 0%,#0e7fd0 55%,#22e1ff 100%)',
  'linear-gradient(135deg,#3d0710 0%,#e11d48 50%,#ff6a1a 100%)',
  'linear-gradient(135deg,#2c0838 0%,#ff2d95 55%,#a855f7 100%)',
]
const wave = (y: number) => `M0 ${y} Q 100 ${y - 34} 200 ${y} T 400 ${y} T 600 ${y} T 800 ${y} V 220 H 0 Z`

function SportArt({ i }: { i: number }) {
  if (i === 0)
    return (
      <div aria-hidden className="absolute inset-y-0 right-0 w-[62%] overflow-hidden">
        {[
          { y: 70, o: 0.14, c: 'slow' },
          { y: 105, o: 0.22, c: '' },
          { y: 140, o: 0.34, c: 'fast' },
        ].map((w, k) => (
          <svg key={k} className={`s-wave ${w.c} absolute bottom-0 left-0 h-[78%] w-[200%]`} viewBox="0 0 800 220" preserveAspectRatio="none">
            <path d={wave(w.y)} fill={`rgba(255,255,255,${w.o})`} />
          </svg>
        ))}
        {[12, 28, 44, 58, 70, 84].map((l, k) => (
          <span
            key={k}
            className="s-bubble absolute bottom-3 rounded-full border-2 border-white/70"
            style={{ left: `${l}%`, width: 8 + (k % 3) * 6, height: 8 + (k % 3) * 6, animationDelay: `${k * 0.55}s` }}
          />
        ))}
      </div>
    )
  if (i === 1)
    return (
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <div className="s-streaks opacity-60" />
        <span className="s-display s-outline-thin s-float absolute -right-2 top-1/2 -translate-y-1/2 text-[220px] leading-none text-white/70 sm:text-[260px]">8</span>
      </div>
    )
  return (
    <div aria-hidden className="absolute inset-y-0 right-0 w-[55%]">
      <svg viewBox="0 0 200 200" className="absolute right-[6%] top-1/2 h-[120%] -translate-y-1/2">
        {[0, 0.6, 1.2].map((d) => (
          <circle key={d} className="s-impact" cx="100" cy="100" r="60" fill="none" stroke="#fff" strokeWidth="5" style={{ animationDelay: `${d}s` }} />
        ))}
        <polygon
          className="s-pop"
          points="100,48 112,82 148,70 126,100 152,124 116,122 112,158 96,128 66,148 78,114 46,100 80,90 70,58 96,76"
          fill="#fff"
          opacity="0.92"
        />
      </svg>
    </div>
  )
}

function Timecode({ run }: { run: boolean }) {
  const [f, setF] = useState(0)
  useEffect(() => {
    if (!run) return
    const id = setInterval(() => setF((x) => x + 3), 100)
    return () => clearInterval(id)
  }, [run])
  const p = (n: number) => String(n).padStart(2, '0')
  return (
    <span className="font-mono tabular-nums">
      {p(Math.floor(f / 1800) % 60)}:{p(Math.floor(f / 30) % 60)}:{p(f % 30)}
    </span>
  )
}

function Sport({ t }: { t: SecretDict }) {
  const s = t.sport
  const vid = useRef<HTMLDivElement>(null)
  const inView = useInView(vid)
  const { scrollYProgress } = useScroll({ target: vid, offset: ['start end', 'end start'] })
  const vy = useTransform(scrollYProgress, [0, 1], [70, -70])
  const vr = useTransform(scrollYProgress, [0, 1], [4, -3])

  return (
    <section id="s-sport" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'radial-gradient(45% 40% at 8% 30%, rgba(34,225,255,.22), transparent 70%), radial-gradient(45% 45% at 95% 70%, rgba(255,45,85,.25), transparent 70%)' }}
      />
      <div className="wrap relative">
        <ChapterHead n={s.n} label={s.label} title={s.title} intro={s.intro} accent="#22e1ff" />
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="grid gap-5">
            {s.items.map((it, i) => (
              <motion.article
                key={it.name}
                className="relative min-h-[190px] overflow-hidden rounded-[28px] p-7 shadow-[0_30px_80px_-40px_rgba(0,0,0,.8)] sm:min-h-[210px] sm:p-8"
                style={{ background: sportBg[i] }}
                initial={{ opacity: 0, x: -70, rotate: -3 }}
                whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.9, delay: i * 0.12, ease }}
                whileHover={{ scale: 1.025, rotate: i % 2 ? 0.8 : -0.8 }}
              >
                <SportArt i={i} />
                <div className="relative z-10 max-w-[62%]">
                  <span className="s-narrow inline-block rounded-full bg-black/35 px-3 py-1 text-[11px] text-white backdrop-blur">{s.tag}</span>
                  <h3 className="s-display mt-4 text-[clamp(36px,4.6vw,62px)]">{it.name}</h3>
                  <p className="mt-3 text-[15px] font-bold text-white/85">{it.line}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.figure ref={vid} style={{ y: vy, rotate: vr }} className="relative mx-auto w-full max-w-[400px]">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[30px] border-2 border-white/15 bg-black shadow-[0_40px_120px_-30px_rgba(255,45,85,.7)]">
              <VideoLoop src={boxMp4} poster={boxPoster} label={s.rec} className="h-full w-full object-cover" />
              <div aria-hidden className="s-scan absolute inset-0 opacity-60" />
              {[
                'left-4 top-4 border-l-[3px] border-t-[3px]',
                'right-4 top-4 border-r-[3px] border-t-[3px]',
                'bottom-4 left-4 border-b-[3px] border-l-[3px]',
                'bottom-4 right-4 border-b-[3px] border-r-[3px]',
              ].map((c) => (
                <span key={c} aria-hidden className={`absolute size-7 border-white/90 ${c}`} />
              ))}
              <div className="absolute left-8 top-8 flex items-center gap-2 text-[12px] font-black tracking-[0.14em]">
                <span className="s-blink size-2.5 rounded-full bg-[#ff2d55]" /> REC
              </div>
              <div className="absolute right-8 top-8 text-[12px] font-bold text-white/85">
                <Timecode run={inView} />
              </div>
              <figcaption className="s-narrow absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-8 pb-8 pt-16 text-[13px]">
                {s.rec}
              </figcaption>
            </div>
            <span className="s-narrow absolute -left-5 top-[16%] -rotate-6 rounded-full bg-[#ff2d55] px-3.5 py-2 text-[12px] text-white shadow-lg">Box · Muay Thai</span>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- gym */

function WeightTrack({ g }: { g: SecretDict['gym'] }) {
  const reduced = useReducedMotion()
  const pos = (kg: number) => ((kg - 70) / 20) * 100
  return (
    <div className="mt-8 rounded-[24px] border border-white/10 bg-white/[0.04] p-6 sm:p-7">
      <div className="flex items-center justify-between text-[12px] font-extrabold uppercase tracking-[0.14em] text-white/55">
        <span>{g.track}</span>
        <span className="text-[#c8ff00]">
          {g.now} → {g.goal}
        </span>
      </div>
      <div className="relative mt-12 h-3 rounded-full bg-white/10">
        <motion.div
          className="absolute inset-y-0 origin-left rounded-full bg-white"
          style={{ left: `${pos(75)}%`, width: `${pos(77) - pos(75)}%` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        />
        <motion.div
          className="s-pulse absolute inset-y-[-3px] origin-left rounded-full"
          style={{ left: `${pos(80)}%`, width: `${pos(85) - pos(80)}%`, background: 'linear-gradient(90deg,#c8ff00,#22e1ff)' }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease }}
        />
        <motion.span
          className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#07050d] bg-[#ff6a1a] shadow-[0_0_24px_#ff6a1a]"
          initial={{ left: `${pos(76)}%` }}
          animate={reduced ? undefined : { left: [`${pos(76)}%`, `${pos(82.5)}%`] }}
          transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 0.8, ease: [0.65, 0, 0.35, 1] }}
        />
        <span className="absolute -top-8 -translate-x-1/2 text-[12px] font-black uppercase text-white" style={{ left: `${pos(76)}%` }}>
          {g.now}
        </span>
        <span className="absolute -top-8 -translate-x-1/2 text-[12px] font-black uppercase text-[#c8ff00]" style={{ left: `${pos(82.5)}%` }}>
          {g.goal}
        </span>
      </div>
      <div className="mt-4 flex justify-between text-[12px] font-bold tabular-nums text-white/45">
        {[70, 75, 80, 85, 90].map((k) => (
          <span key={k}>{k}</span>
        ))}
      </div>
    </div>
  )
}

function Gym({ t }: { t: SecretDict }) {
  const g = t.gym
  const tiles: { big: ReactNode; small: string; hot?: boolean }[] = [
    { big: <Count to={3} />, small: g.years },
    { big: '75–77', small: `${g.now} · ${g.kg}` },
    { big: <Count to={10} prefix="~" suffix="%" />, small: g.bf },
    { big: '80–85', small: `${g.goal} · ${g.kg}`, hot: true },
  ]
  return (
    <section id="s-gym" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'radial-gradient(50% 50% at 88% 18%, rgba(255,106,26,.32), transparent 70%), radial-gradient(45% 45% at 6% 85%, rgba(200,255,0,.16), transparent 70%)' }}
      />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="relative order-2 mx-auto w-full max-w-[460px] lg:order-1">
          <ParallaxImg
            src={gymPortrait}
            alt={g.photoAlt}
            radius={32}
            className="s-duo aspect-[3/4] rounded-[32px]"
            imgClassName="object-[50%_18%]"
            style={{ '--dark': '#3b0d1a', '--light': '#ffb38a' } as CSSProperties}
          />
          <motion.div
            className="absolute -right-4 -top-6 grid size-28 place-items-center rounded-full bg-[#c8ff00] text-center text-[#0b0814] shadow-[0_20px_50px_-15px_rgba(200,255,0,.8)] sm:-right-8 sm:size-32"
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 12 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.3 }}
          >
            <span>
              <span className="s-display block text-[44px] sm:text-[52px]">
                <Count to={3} />
              </span>
              <span className="s-narrow block text-[10px]">{g.years}</span>
            </span>
          </motion.div>
        </div>

        <div className="order-1 lg:order-2">
          <ChapterHead n={g.n} label={g.label} title={g.title} intro={g.intro} accent="#ff6a1a" />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 2xl:grid-cols-4">
            {tiles.map((tl, i) => (
              <motion.div
                key={i}
                className={`rounded-[22px] p-5 ${tl.hot ? 'bg-gradient-to-br from-[#c8ff00] to-[#22e1ff] text-[#0b0814]' : 'border border-white/10 bg-white/[0.05]'}`}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                transition={{ type: 'spring', stiffness: 160, damping: 16, delay: i * 0.08 }}
                whileHover={{ y: -6, rotate: i % 2 ? 2 : -2 }}
              >
                <div className="s-display text-[clamp(30px,3.4vw,44px)]">{tl.big}</div>
                <div className={`mt-2 text-[12px] font-extrabold uppercase tracking-[0.1em] ${tl.hot ? 'text-black/70' : 'text-white/55'}`}>{tl.small}</div>
              </motion.div>
            ))}
          </div>
          <WeightTrack g={g} />
        </div>
      </div>
      <div className="relative mt-20 overflow-hidden py-6 sm:mt-28">
        <Band items={g.words} speed={2.6} rotate={-2} className="text-[#ff6a1a]" itemClassName="s-outline-thin" />
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- moto */

function Moto({ t }: { t: SecretDict }) {
  const m = t.moto
  const big = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: big, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.55], [1.3, 1])
  const tx = useTransform(scrollYProgress, [0, 1], ['10%', '-55%'])

  return (
    <section id="s-moto" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 overflow-hidden opacity-25">
        <div className="s-streaks" />
      </div>
      <div className="wrap relative">
        <ChapterHead n={m.n} label={m.label} title={m.title} intro={m.intro} accent="#ffd60a" />
      </div>

      <motion.div
        ref={big}
        className="relative mt-14 h-[min(76vh,740px)] overflow-hidden sm:mx-[max(2vw,12px)] sm:rounded-[36px]"
        initial={{ clipPath: 'inset(10% 10% 10% 10% round 60px)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 36px)' }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.3, ease }}
      >
        <motion.img src={motoCorner} alt={m.alts[0]} loading="lazy" draggable={false} style={{ scale }} className="h-full w-full object-cover object-[60%_50%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
        <div aria-hidden className="absolute inset-0 overflow-hidden opacity-40 mix-blend-screen">
          <div className="s-streaks" />
        </div>
        <motion.div style={{ x: tx }} className="s-display pointer-events-none absolute bottom-[5%] left-0 whitespace-nowrap text-[clamp(90px,19vw,300px)] text-white mix-blend-difference">
          ZX-6R · 636 · ZX-6R
        </motion.div>
        <div className="absolute left-5 top-5 flex flex-wrap gap-2 sm:left-8 sm:top-8">
          {['2005', '636 cm³', 'Kawasaki'].map((c) => (
            <span key={c} className="s-narrow rounded-full bg-[#ffd60a] px-3 py-1.5 text-[12px] text-black">
              {c}
            </span>
          ))}
        </div>
      </motion.div>

      <div className="wrap relative mt-16 grid items-center gap-10 lg:grid-cols-2">
        <div className="relative flex flex-col items-center overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-6 sm:p-10">
          <HorsepowerGauge stock={131} now={142} labels={{ hp: m.hp, stock: m.stock, now: m.now }} />
          <div className="mt-1 flex items-center gap-3">
            <motion.span
              className="rounded-full bg-[#ffd60a] px-3.5 py-1.5 text-[15px] font-black text-black"
              initial={{ scale: 0 }}
              whileInView={{ scale: [0, 1.3, 1] }}
              viewport={{ once: true }}
              transition={{ delay: 2.4, duration: 0.6 }}
            >
              +11 {m.hp}
            </motion.span>
            <span className="text-[15px] font-bold text-white/60">
              {m.stock} 131 → {m.now} 142
            </span>
          </div>
        </div>

        <div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-white/15">
            {m.specs.map(([k, v], i) => (
              <motion.div
                key={k}
                className="bg-black p-5 sm:p-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <dt className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/45">{k}</dt>
                <dd className="s-display mt-2 text-[clamp(20px,2.2vw,28px)] leading-none">{v}</dd>
              </motion.div>
            ))}
          </dl>
          <h3 className="s-narrow mt-10 text-[13px] text-[#ffd60a]">{m.modsTitle}</h3>
          <ul className="mt-4 grid gap-3">
            {m.mods.map((mod, i) => (
              <motion.li
                key={mod}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-[17px] font-extrabold sm:text-[19px]"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                transition={{ duration: 0.7, delay: i * 0.1, ease }}
                whileHover={{ x: 8 }}
              >
                <motion.span
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-[#ffd60a] text-black"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.3 + i * 0.1 }}
                >
                  <Check size={17} strokeWidth={3.4} />
                </motion.span>
                {mod}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap relative mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-[1fr_1fr_0.8fr]">
        <ParallaxImg src={motoLean} alt={m.alts[1]} radius={28} className="aspect-[3/4] rounded-[28px]" />
        <ParallaxImg src={motoSit} alt={m.alts[2]} radius={28} className="aspect-[3/4] rounded-[28px] lg:mt-20" />
        <div className="col-span-2 grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-1 lg:grid-cols-1 lg:content-center">
          <motion.div
            className="rounded-[28px] bg-[#ffd60a] p-6 text-black"
            initial={{ opacity: 0, y: 50, rotate: 4 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          >
            <div className="s-display text-[clamp(56px,7vw,92px)]">
              <Count to={2} suffix="+" />
            </div>
            <div className="mt-2 text-[13px] font-extrabold uppercase tracking-[0.12em]">{m.years}</div>
          </motion.div>
          <motion.div
            className="relative overflow-hidden rounded-[28px] border border-[#ffd60a]/40 shadow-[0_0_60px_-10px_rgba(255,214,10,.55)]"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
          >
            <img src={speedo} alt={m.alts[3]} loading="lazy" draggable={false} className="h-full w-full object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- gaming */

function Gaming({ t }: { t: SecretDict }) {
  const g = t.gaming
  return (
    <section
      id="s-gaming"
      className="relative overflow-hidden py-24 sm:py-32"
      style={{
        background:
          'radial-gradient(60% 50% at 15% 10%, rgba(79,70,229,.5), transparent 70%), radial-gradient(50% 50% at 92% 65%, rgba(243,201,105,.22), transparent 70%), radial-gradient(40% 40% at 50% 100%, rgba(255,45,149,.2), transparent 70%), #05060f',
      }}
    >
      <div className="wrap relative">
        <ChapterHead n={g.n} label={g.label} title={g.title} intro={g.intro} accent="#7dd8ff" />

        <motion.div
          className="mt-14 overflow-hidden"
          initial={{ opacity: 0, scale: 1.25, filter: 'blur(16px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.1, ease }}
        >
          <p
            data-text="Challenger"
            className="s-display s-glitch text-[clamp(30px,9.4vw,148px)] leading-none text-[#f3c969] [text-shadow:0_0_40px_rgba(243,201,105,.45)]"
          >
            Challenger
          </p>
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <motion.div
            className="s-ring rounded-[28px] shadow-[0_40px_120px_-40px_rgba(125,216,255,.7)]"
            initial={{ opacity: 0, y: 70, rotate: -4 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1, ease }}
          >
            <img src={challenger} alt={g.alts[0]} loading="lazy" draggable={false} className="block aspect-[16/9] w-full rounded-[25px] object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 70, rotate: 4 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1, delay: 0.12, ease }}
          >
            <HoloCard className="aspect-[16/9]">
              <img src={fanart} alt={g.alts[1]} loading="lazy" draggable={false} className="h-full w-full object-cover" />
            </HoloCard>
          </motion.div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { big: <Count to={15} suffix="+" />, small: g.years, c: '#7dd8ff' },
            { big: 'LoL', small: `${g.main} · League of Legends`, c: '#f3c969' },
            { big: '×2+', small: `Challenger · ${g.times}`, c: '#ff2d95' },
          ].map((x, i) => (
            <motion.div
              key={i}
              className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease }}
              whileHover={{ y: -6 }}
            >
              <div className="s-display text-[clamp(40px,4.6vw,64px)]" style={{ color: x.c }}>
                {x.big}
              </div>
              <div className="mt-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-white/55">{x.small}</div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="relative mt-20 overflow-hidden py-6">
        <Band items={g.words} speed={3} rotate={2} className="bg-[#f3c969] text-[#05060f]" />
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- setup */

function Setup({ t }: { t: SecretDict }) {
  const s = t.setup
  const tiles: { src: string; alt: string; cls: string; video?: string; label?: string; live?: boolean }[] = [
    { src: setupEvolution, alt: s.alts[0], cls: 'col-span-2 aspect-[2000/780] lg:col-span-3 lg:row-span-2 lg:aspect-auto', label: s.evo },
    { src: deskLivePoster, video: deskLiveMp4, alt: s.alts[2], cls: 'aspect-[3/4] lg:row-span-2 lg:aspect-auto', live: true },
    { src: deskWide, alt: s.alts[1], cls: 'col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto' },
    { src: pcCool, alt: s.alts[3], cls: 'aspect-[3/4] lg:row-span-2 lg:aspect-auto' },
    { src: pcHot, alt: s.alts[4], cls: 'col-span-2 aspect-[4/3] sm:col-span-1 sm:aspect-[3/4] lg:row-span-2 lg:aspect-auto' },
  ]
  return (
    <section
      id="s-setup"
      className="relative overflow-hidden py-24 sm:py-32"
      style={{ background: 'radial-gradient(55% 45% at 80% 15%, rgba(168,85,247,.4), transparent 70%), radial-gradient(45% 40% at 10% 90%, rgba(255,45,149,.18), transparent 70%)' }}
    >
      <div className="wrap relative">
        <ChapterHead n={s.n} label={s.label} title={s.title} intro={s.intro} accent="#a855f7" />
        <div className="mt-14 grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[190px] lg:grid-cols-4">
          {tiles.map((tl, i) => (
            <motion.figure
              key={tl.alt}
              className={`group relative overflow-hidden rounded-[26px] bg-white/5 ${tl.cls}`}
              initial={{ clipPath: 'inset(100% 0% 0% 0% round 26px)' }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 26px)' }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 1.1, delay: (i % 3) * 0.12, ease }}
            >
              {tl.video ? (
                <VideoLoop src={tl.video} poster={tl.src} label={tl.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
              ) : (
                <img src={tl.src} alt={tl.alt} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
              )}
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a0a5e]/60 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-30" />
              {tl.label && <span className="s-narrow absolute bottom-4 left-4 rounded-full bg-white px-3 py-1.5 text-[12px] text-black">{tl.label}</span>}
              {tl.live && (
                <span className="s-narrow absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[11px] text-white backdrop-blur">
                  <span className="s-blink size-2 rounded-full bg-[#ff2d55]" /> {s.live}
                </span>
              )}
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- hobbies */

function HikeArt() {
  const reduced = useReducedMotion()
  return (
    <svg aria-hidden viewBox="0 0 400 520" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
      {[
        [60, 60],
        [300, 40],
        [210, 110],
        [340, 150],
        [110, 170],
      ].map(([x, y], i) => (
        <circle key={i} className="s-twinkle" cx={x} cy={y} r={i % 2 ? 1.8 : 2.6} fill="#fff" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <circle className="s-float" cx="285" cy="190" r="46" fill="#ffd27a" opacity="0.95" />
      <path d="M-20 360 L70 250 L130 310 L210 200 L300 300 L360 240 L430 330 L430 520 L-20 520 Z" fill="#5b2bb0" opacity="0.75" />
      <path d="M-20 400 L60 330 L140 380 L230 270 L320 370 L420 320 L420 520 L-20 520 Z" fill="#3a1a7a" />
      <motion.path
        d="M30 520 C 80 470, 120 470, 150 440 S 200 380, 230 330 S 240 290, 232 272"
        fill="none"
        stroke="#c8ff00"
        strokeWidth="4"
        strokeDasharray="10 9"
        strokeLinecap="round"
        initial={{ pathLength: reduced ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.4, ease: 'easeInOut', delay: 0.3 }}
      />
      <g transform="translate(228 230)">
        <line x1="4" y1="44" x2="4" y2="0" stroke="#fff" strokeWidth="3" />
        <path className="s-float" d="M5 1 L34 9 L5 18 Z" fill="#ff2d95" />
      </g>
      <path d="M-20 450 L80 410 L170 450 L260 400 L420 460 L420 520 L-20 520 Z" fill="#170b38" />
    </svg>
  )
}

function TravelArt() {
  const reduced = useReducedMotion()
  const d = 'M40 380 C 90 180, 300 330, 350 120'
  return (
    <svg aria-hidden viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      {Array.from({ length: 22 }, (_, i) => (
        <circle
          key={i}
          className="s-twinkle"
          cx={(i * 73) % 400}
          cy={(i * 131) % 300}
          r={i % 3 ? 1.4 : 2.2}
          fill="#fff"
          style={{ animationDelay: `${(i % 7) * 0.35}s` }}
        />
      ))}
      <path d={d} fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" className="s-dash" />
      {[
        [40, 380],
        [350, 120],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="18" fill="none" stroke="#22e1ff" strokeWidth="2" className="s-impact" style={{ animationDelay: `${i * 0.9}s` }} />
          <circle cx={x} cy={y} r="7" fill={i ? '#ff2d95' : '#c8ff00'} />
        </g>
      ))}
      <g>
        <path d="M-14 0 L14 0 M2 0 L-6 -12 M2 0 L-6 12 M-12 0 L-16 -6 M-12 0 L-16 6" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />
        {!reduced && <animateMotion dur="5.5s" repeatCount="indefinite" rotate="auto" path={d} />}
      </g>
    </svg>
  )
}

const beams = [
  { c: '#ff2d95', from: '-48deg', to: '10deg', d: '3.2s', l: '30%' },
  { c: '#22e1ff', from: '30deg', to: '-25deg', d: '2.6s', l: '70%' },
  { c: '#c8ff00', from: '-20deg', to: '35deg', d: '3.8s', l: '50%' },
  { c: '#a855f7', from: '45deg', to: '-5deg', d: '2.9s', l: '15%' },
  { c: '#fff', from: '-35deg', to: '25deg', d: '4.4s', l: '85%' },
]

function FestivalArt({ label }: { label: string }) {
  return (
    <div aria-hidden className="absolute inset-0">
      <VideoLoop src={festivalMp4} poster={festivalPoster} label={label} className="absolute inset-0 h-full w-full object-cover opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#ff2d95]/25 via-transparent to-black/80 mix-blend-screen" />
      <div className="absolute inset-0 overflow-hidden">
        {beams.map((b, i) => (
          <span key={i} className="s-beam" style={{ '--c': b.c, '--from': b.from, '--to': b.to, '--d': b.d, left: b.l } as CSSProperties} />
        ))}
      </div>
      <div className="s-eq absolute inset-x-6 bottom-[132px] flex h-16 items-end gap-[3px] opacity-90">
        {Array.from({ length: 28 }, (_, i) => (
          <span
            key={i}
            style={{
              background: `linear-gradient(to top, #ff2d95, ${i % 3 === 0 ? '#c8ff00' : i % 3 === 1 ? '#22e1ff' : '#a855f7'})`,
              animationDuration: `${0.45 + ((i * 37) % 60) / 100}s`,
              animationDelay: `${-((i * 53) % 90) / 100}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

function Hobby({ t }: { t: SecretDict }) {
  const h = t.hobby
  const arts = [<HikeArt key="h" />, <TravelArt key="t" />, <FestivalArt key="f" label={h.items[2].name} />]
  const bgs = [
    'linear-gradient(180deg,#120a33 0%,#6d28d9 52%,#ff7a59 100%)',
    'linear-gradient(180deg,#020b24 0%,#0d3f86 55%,#ff4f9a 100%)',
    '#000',
  ]
  return (
    <section id="s-hobby" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'radial-gradient(50% 45% at 15% 20%, rgba(200,255,0,.14), transparent 70%), radial-gradient(45% 45% at 90% 80%, rgba(34,225,255,.18), transparent 70%)' }}
      />
      <div className="wrap relative">
        <ChapterHead n={h.n} label={h.label} title={h.title} intro={h.intro} accent="#c8ff00" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {h.items.map((it, i) => (
            <motion.article
              key={it.name}
              className="relative h-[440px] overflow-hidden rounded-[32px] shadow-[0_40px_100px_-40px_rgba(0,0,0,.9)] sm:h-[520px]"
              style={{ background: bgs[i] }}
              initial={{ opacity: 0, y: 90, rotate: [-5, 0, 5][i] }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1, delay: i * 0.12, ease }}
              whileHover={{ y: -10, rotate: [-1.2, 0, 1.2][i] }}
            >
              {arts[i]}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-7 pt-20">
                <h3 className="s-display text-[clamp(36px,3.6vw,50px)]">{it.name}</h3>
                <p className="mt-2 text-[15px] font-bold text-white/80">{it.line}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- outro */

function Outro({ t }: { t: SecretDict }) {
  return (
    <section className="relative overflow-hidden py-32 text-center sm:py-44">
      <div className="s-blobs">
        <span className="s-blob b1" />
        <span className="s-blob b2" />
        <span className="s-blob b3" />
      </div>
      <div className="wrap relative">
        <h2 className="s-display mx-auto max-w-[16ch] text-[clamp(38px,6.6vw,100px)] leading-[0.96]">
          <Kinetic text={t.outro.title} stagger={0.018} />
        </h2>
        <motion.button
          type="button"
          onClick={closeSecret}
          className="s-ring mx-auto mt-14 inline-flex rounded-full"
          style={{ '--ring-3': '#c8ff00' } as CSSProperties}
          whileHover={{ scale: 1.06, rotate: -1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="flex items-center gap-3 rounded-full bg-[#0b0814] px-8 py-5 text-[18px] font-black sm:px-10 sm:text-[22px]">
            <RotateCcw size={22} strokeWidth={2.8} />
            {t.back}
          </span>
        </motion.button>
        <p className="mt-5 text-[14px] font-semibold text-white/50">{t.outro.hint}</p>
        <p className="s-narrow mt-24 text-[12px] text-white/35">
          tothkevemate {t.brandPath}
        </p>
      </div>
    </section>
  )
}
