import '@fontsource-variable/archivo/standard.css'
import './secret.css'
import { Fragment, createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ChangeEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useInView,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { ArrowLeft, ArrowUpRight, Lock, LockOpen } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { closeSecret } from '../lib/secret'
import { lockScroll, scrollToElement } from '../lib/scroll'
import { useActiveSection, useFinePointer, useMediaQuery } from '../lib/hooks'
import { SECRET_CODE, SPOTIFY_PROFILE, secretContent, type SecretDict } from './content'
import { Kinetic, VelocityMarquee, VideoLoop, ease, useScrollSpeed } from './fx'

import motoSit from './media/moto-sit.webp'
import motoCorner from './media/moto-corner.webp'
import boxMp4 from './media/box.mp4'
import boxPoster from './media/box-poster.webp'
import festivalMp4 from './media/festival.mp4'
import festivalPoster from './media/festival-poster.webp'
import challenger from './media/challenger.webp'
import physiqueMp4 from './media/physique.mp4'
import physiquePoster from './media/physique-poster.webp'
import gymBack from './media/gym-back.webp'
import gymDark from './media/gym-dark.webp'
import gymShirt from './media/gym-shirt.webp'
import leblanc from './media/champs/leblanc.webp'
import katarina from './media/champs/katarina.webp'
import vladimir from './media/champs/vladimir.webp'
import kassadin from './media/champs/kassadin.webp'

const CHAPTERS = ['s-adrenalin', 's-edzes', 's-zene', 's-gaming'] as const

/** True once the code has been accepted: the page's own entrance animations wait for it. */
const Unlocked = createContext(false)
const useUnlocked = () => useContext(Unlocked)

const goTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) scrollToElement(el, 0)
}

/**
 * 0 → 1 → 1 → 0 over [a, b] with soft edges: for scenes that take turns on one sticky stage.
 * The first scene starts visible and the last one stays; every input stays inside 0…1 (scroll timelines need that).
 */
const useWindow = (p: MotionValue<number>, a: number, b: number, edge = 0.035) => {
  const first = a <= 0
  const last = b >= 1
  const input = first ? [0, b - edge, b + edge] : last ? [a - edge, a + edge, 1] : [a - edge, a + edge, b - edge, b + edge]
  const output = first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0]
  return useTransform(p, input, output)
}

export function Secret() {
  const { lang } = useLang()
  const t = secretContent[lang]
  const [unlocked, setUnlocked] = useState(false)
  const sheet = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSecret()
    }
    window.addEventListener('keydown', onKey)
    const metas = [...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')]
    const prev = metas.map((m) => m.content)
    metas.forEach((m) => (m.content = '#0a0a0a'))
    return () => {
      window.removeEventListener('keydown', onKey)
      metas.forEach((m, i) => (m.content = prev[i]))
    }
  }, [])

  // nothing scrolls behind the lock
  useEffect(() => {
    lockScroll(!unlocked)
    return () => lockScroll(false)
  }, [unlocked])

  return (
    <Unlocked.Provider value={unlocked}>
      <div className="secret">
        <div aria-hidden className="s-grain" />
        <TopBar t={t} />
        <motion.div
          ref={sheet}
          inert={!unlocked}
          initial={false}
          animate={unlocked ? { filter: 'blur(0px) brightness(1)', scale: 1 } : { filter: 'blur(22px) brightness(0.5)', scale: 1.05 }}
          transition={{ duration: unlocked ? 1.3 : 0, ease, delay: unlocked ? 0.25 : 0 }}
          // once sharp, drop the filter completely: a full-page filter costs a lot while scrolling
          onAnimationComplete={() => {
            if (unlocked && sheet.current) sheet.current.style.filter = 'none'
          }}
        >
          <main>
            <Adrenalin t={t} />
            <Training t={t} />
            <Music t={t} />
            <Gaming t={t} />
            <Outro t={t} />
          </main>
        </motion.div>
        <AnimatePresence>{!unlocked && <Gate key="gate" t={t} onUnlock={() => setUnlocked(true)} />}</AnimatePresence>
      </div>
    </Unlocked.Provider>
  )
}

/* ---------------------------------------------------------------- the lock */

function Gate({ t, onUnlock }: { t: SecretDict; onUnlock: () => void }) {
  const [val, setVal] = useState('')
  const [state, setState] = useState<'idle' | 'wrong' | 'ok'>('idle')
  const input = useRef<HTMLInputElement>(null)
  const shake = useAnimationControls()
  const reduced = useReducedMotion()

  // focus once the page has finished turning over; any digit typed anywhere also lands in the input
  useEffect(() => {
    const id = window.setTimeout(() => input.current?.focus({ preventScroll: true }), 700)
    const onKey = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key) && document.activeElement !== input.current) input.current?.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(id)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (state === 'ok') return
    const v = e.target.value.replace(/\D/g, '').slice(0, 3)
    setVal(v)
    if (v.length < 3) {
      if (state === 'wrong') setState('idle')
      return
    }
    if (v === SECRET_CODE) {
      setState('ok')
      input.current?.blur()
      window.setTimeout(onUnlock, reduced ? 0 : 750)
    } else {
      setState('wrong')
      void shake.start({ x: reduced ? 0 : [0, -16, 13, -9, 6, -3, 0], transition: { duration: 0.5 } })
      window.setTimeout(() => setVal(''), 520)
    }
  }

  const active = Math.min(val.length, 2)
  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center px-5"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.5 } }}
    >
      {/* a line of light splits the screen as the lock opens */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-0 right-0 top-1/2 h-px origin-center bg-white"
        initial={{ scaleX: 0, opacity: 0 }}
        exit={{ scaleX: [0, 1, 1], opacity: [1, 1, 0], transition: { duration: 0.9, times: [0, 0.55, 1], ease } }}
      />
      <motion.div
        className="relative flex w-full max-w-[460px] flex-col items-center text-center"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease, delay: 0.45 } }}
        exit={{ opacity: 0, y: -24, scale: 0.94, filter: 'blur(8px)', transition: { duration: 0.45, ease } }}
      >
        <span className="s-narrow inline-flex items-center gap-2 text-[12px] text-white/60">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={state === 'ok' ? 'o' : 'l'} initial={{ rotate: -30, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 30, opacity: 0 }}>
              {state === 'ok' ? <LockOpen size={15} strokeWidth={2.4} /> : <Lock size={15} strokeWidth={2.4} />}
            </motion.span>
          </AnimatePresence>
          {state === 'ok' ? t.gate.ok : t.gate.label}
        </span>
        <h2 className="s-display mt-5 text-[clamp(44px,12vw,92px)] [--w:88]">
          <Kinetic text={t.gate.title} play delay={0.55} />
        </h2>

        <motion.label animate={shake} className="relative mt-9 flex cursor-text gap-3 sm:gap-4">
          <span className="sr-only">{t.gate.input}</span>
          <input
            ref={input}
            value={val}
            onChange={onChange}
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="one-time-code"
            maxLength={3}
            aria-describedby="s-gate-msg"
            className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
          />
          {[0, 1, 2].map((i) => {
            const ch = val[i]
            const ok = state === 'ok'
            const wrong = state === 'wrong'
            return (
              <motion.span
                key={i}
                aria-hidden
                className={`relative grid h-[84px] w-[66px] place-items-center rounded-2xl border text-[44px] sm:h-[96px] sm:w-[76px] ${
                  ok ? 'border-white bg-white text-black' : wrong && val.length === 3 ? 'border-white/70 text-white/60' : ch ? 'border-white/60' : 'border-white/20'
                }`}
                animate={ok ? { scale: [1, 1.12, 1], transition: { delay: i * 0.08, duration: 0.45 } } : { scale: 1 }}
                style={{ transition: `background-color .35s ${i * 0.08}s, color .35s ${i * 0.08}s, border-color .25s` }}
              >
                <span className="s-display [--w:100]">{ch ?? ''}</span>
                {!ch && i === active && state !== 'ok' && <span className="s-caret absolute h-9 w-[2px] bg-white" />}
              </motion.span>
            )
          })}
        </motion.label>

        <p id="s-gate-msg" aria-live="polite" className="mt-6 min-h-[1.5em] text-[15px] font-medium text-white/55">
          {state === 'wrong' ? t.gate.wrong : t.gate.hint}
        </p>

        <button
          type="button"
          onClick={closeSecret}
          className="mt-10 inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-[14px] font-bold text-white/80 transition-colors hover:border-white/60 hover:text-white"
        >
          <ArrowLeft size={16} strokeWidth={2.6} />
          {t.back}
        </button>
      </motion.div>
    </motion.div>
  )
}

/* ---------------------------------------------------------------- chrome */

function TopBar({ t }: { t: SecretDict }) {
  const { lang, setLang } = useLang()
  const unlocked = useUnlocked()
  const active = useActiveSection(CHAPTERS)
  const { scrollYProgress, scrollY } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 26 })
  const bg = useTransform(scrollY, [0, 160], ['rgba(10,10,10,0)', 'rgba(10,10,10,0.8)'])

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 backdrop-blur-md"
      style={{ backgroundColor: bg }}
      initial={{ y: -90 }}
      animate={{ y: unlocked ? 0 : -90 }}
      transition={{ duration: 0.9, delay: unlocked ? 0.9 : 0, ease }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-[max(4vw,16px)]">
        <button type="button" onClick={() => goTo('s-adrenalin')} className="flex min-w-0 items-baseline gap-1.5">
          <span className="text-[19px] font-black tracking-[-0.04em] sm:text-[21px]">tothkevemate</span>
          <span className="hidden text-[13px] font-semibold text-white/40 sm:inline">{t.brandPath}</span>
        </button>

        <nav className="mx-auto hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 lg:flex">
          {t.chapters.map((c, i) => (
            <button key={c.id} type="button" onClick={() => goTo(c.id)} className="relative rounded-full px-4 py-1.5 text-[13px] font-bold">
              {active === c.id && <motion.span layoutId="s-chip" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span className={`relative transition-colors ${active === c.id ? 'text-black' : 'text-white/60 hover:text-white'}`}>
                <span className="mr-1.5 opacity-50">0{i + 1}</span>
                {c.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
          <div className="flex rounded-full border border-white/15 p-0.5 text-[12px] font-extrabold">
            {(['hu', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`min-h-8 min-w-9 rounded-full px-2 uppercase transition-colors ${lang === l ? 'bg-white text-black' : 'text-white/55 hover:text-white'}`}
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
      <motion.div className="h-px origin-left bg-white" style={{ scaleX: bar }} />
    </motion.header>
  )
}

function Label({ n, text, className = '' }: { n: string; text: string; className?: string }) {
  return (
    <span className={`s-narrow inline-flex items-center gap-3 text-[12px] text-white/55 ${className}`}>
      <span className="text-white">{n}</span>
      <span className="h-px w-8 bg-white/40" />
      {text}
    </span>
  )
}

/* ---------------------------------------------------------------- 01 adrenaline */

const STREAKS = Array.from({ length: 16 }, (_, i) => ({
  top: `${(i * 61) % 100}%`,
  w: `${18 + ((i * 37) % 30)}vw`,
  dur: `${0.9 + ((i * 13) % 10) / 10}s`,
  delay: `${-((i * 7) % 10) / 10}s`,
}))

/** Light streaks: faint while still, bright while scrolling fast. */
function SpeedLines() {
  const speed = useScrollSpeed()
  const reduced = useReducedMotion()
  const opacity = useTransform(speed, (v) => Math.min(0.85, 0.08 + Math.abs(v) / 2600))
  if (reduced) return null
  return (
    <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[5] overflow-hidden" style={{ opacity }}>
      {STREAKS.map((s, i) => (
        <span key={i} className="s-streak" style={{ top: s.top, width: s.w, animationDuration: s.dur, animationDelay: s.delay }} />
      ))}
    </motion.div>
  )
}

function Adrenalin({ t }: { t: SecretDict }) {
  const a = t.adrenalin
  const ref = useRef<HTMLElement>(null)
  const unlocked = useUnlocked()
  const reduced = useReducedMotion()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const desk = useMediaQuery('(min-width: 1024px)')

  // four scenes take turns on one sticky stage
  const s0 = useWindow(p, 0, 0.22)
  const s1 = useWindow(p, 0.25, 0.5)
  const s2 = useWindow(p, 0.53, 0.74)
  const s3 = useWindow(p, 0.77, 1)
  const y0 = useTransform(s0, [0, 1], [-40, 0])
  const y1 = useTransform(s1, [0, 1], [60, 0])
  const y2 = useTransform(s2, [0, 1], [60, 0])
  const y3 = useTransform(s3, [0, 1], [60, 0])

  // photos: sitting → cornering → the bag
  const ph0 = useTransform(p, [0.46, 0.56], [1, 0])
  const ph1 = useTransform(p, [0.46, 0.56, 0.72, 0.8], [0, 1, 1, 0])
  const ph2 = useTransform(p, [0.72, 0.8], [0, 1])
  const zoom = useTransform(p, [0, 1], [1.12, 1])
  const drift = useTransform(p, [0, 1], ['0%', '-6%'])

  // the title stretches as you scroll and gets out of the way
  const wdth = useTransform(p, [0, 0.22], desk ? [104, 72] : [88, 70])
  const titleVar = useMotionTemplate`${wdth}`
  const titleY = useTransform(p, [0, 0.25], [0, desk ? -40 : -20])
  const titleScale = useTransform(p, [0, 0.25], [1, desk ? 0.62 : 0.7])

  // horsepower climbs with the scroll
  const hpRaw = useTransform(p, [0.27, 0.44], [131, 142])
  const [hp, setHp] = useState(reduced ? 142 : 131)
  useMotionValueEvent(hpRaw, 'change', (v) => setHp(Math.round(v)))
  const modsLine = useTransform(p, [0.3, 0.46], [0, 1])

  const step = useTransform(p, [0, 0.25, 0.53, 0.77, 1], [1, 2, 3, 4, 4])
  const [stepN, setStepN] = useState(1)
  useMotionValueEvent(step, 'change', (v) => setStepN(Math.min(4, Math.max(1, Math.floor(v)))))

  return (
    <section id="s-adrenalin" ref={ref} className="relative h-[460svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* photos */}
        <motion.div
          className="absolute inset-0 overflow-hidden brightness-[0.88] lg:left-[36%] lg:[mask-image:linear-gradient(90deg,transparent,#000_45%)]"
          style={{ x: drift }}
        >
          <motion.div className="absolute inset-0" style={{ opacity: ph0, scale: zoom }}>
            <motion.img
              src={motoSit}
              alt={a.photoAlt}
              className="h-full w-full object-cover object-[30%_30%] lg:object-[40%_35%]"
              initial={{ clipPath: 'inset(12% 0% 12% 30%)' }}
              animate={unlocked ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
              transition={{ duration: 1.6, ease, delay: 0.6 }}
            />
          </motion.div>
          <motion.img src={motoCorner} alt={a.cornerAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[55%_50%] grayscale" style={{ opacity: ph1, scale: zoom }} />
          <motion.div className="absolute inset-0" style={{ opacity: ph2 }}>
            <VideoLoop src={boxMp4} poster={boxPoster} label={a.boxAlt} className="h-full w-full object-cover object-[50%_35%] grayscale" />
          </motion.div>
          {/* fade the photo into the black, towards the text */}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,.82)_0%,rgba(10,10,10,.2)_34%,rgba(10,10,10,.5)_62%,#0a0a0a_100%)] lg:bg-none" />
        </motion.div>
        <SpeedLines />

        {/* text column */}
        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col px-[max(4vw,16px)] pb-[max(5svh,28px)] pt-24 lg:justify-center lg:pb-0 lg:pt-16">
          <motion.div style={{ y: titleY, scale: titleScale }} className="origin-bottom-left lg:origin-top-left lg:mix-blend-difference">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: unlocked ? 1 : 0 }} transition={{ duration: 0.8, delay: 1.0 }}>
              <Label n={a.n} text={a.label} />
            </motion.div>
            <h1 className="mt-4">
              <span className="s-display s-outline block text-[clamp(34px,6vw,84px)] [--w:100]">
                <Kinetic text={a.pre} play={unlocked} delay={0.9} />
              </span>
              <motion.span className="s-display block text-[clamp(56px,12.6vw,186px)]" style={{ '--w': titleVar } as unknown as CSSProperties}>
                <Kinetic text={a.title} play={unlocked} delay={1.0} stagger={0.04} />
              </motion.span>
            </h1>
          </motion.div>

          <div className="relative z-10 mt-auto min-h-[300px] lg:mt-6 lg:min-h-[380px] lg:max-w-[560px]">
            {/* 1: why */}
            <motion.div className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-0" style={{ opacity: s0, y: y0 }}>
              <motion.p
                className="max-w-[34rem] text-[19px] font-medium leading-relaxed text-white/80 sm:text-[22px]"
                initial={{ opacity: 0, y: 24 }}
                animate={unlocked ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 1, delay: 1.5, ease }}
              >
                {a.intro}
              </motion.p>
              <motion.span
                className="s-narrow mt-8 inline-flex items-center gap-3 text-[12px] text-white/50"
                initial={{ opacity: 0 }}
                animate={unlocked ? { opacity: 1 } : undefined}
                transition={{ delay: 2.1 }}
              >
                <motion.span className="block h-8 w-px origin-top bg-white/60" animate={reduced ? undefined : { scaleY: [0, 1, 0], y: [0, 0, 12] }} transition={{ duration: 1.8, repeat: Infinity }} />
                {a.scroll}
              </motion.span>
            </motion.div>

            {/* 2: the bike */}
            <motion.div className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-0" style={{ opacity: s1, y: y1 }}>
              <span className="s-narrow text-[12px] text-white/50">{a.bike.kicker}</span>
              <h2 className="s-display mt-2 text-[clamp(30px,5vw,58px)] [--w:110]">{a.bike.name}</h2>
              <p className="mt-2 text-[15px] font-semibold text-white/55">{a.bike.meta}</p>
              <div className="mt-5 flex items-end gap-4">
                <span className="s-display text-[clamp(84px,13vw,170px)] tabular-nums [--w:112]">{hp}</span>
                <span className="pb-3">
                  <span className="s-narrow block text-[12px] text-white">{a.bike.hp}</span>
                  <span className="block text-[13px] font-semibold text-white/45">{a.bike.stock}</span>
                </span>
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-x-6">
                {a.bike.mods.map((m, i) => (
                  <ModRow key={i} text={m} line={modsLine} index={i} />
                ))}
              </ul>
              <p className="mt-3 text-[14px] font-medium text-white/50">{a.bike.since}</p>
            </motion.div>

            {/* 3: track days */}
            <motion.div className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-0" style={{ opacity: s2, y: y2 }}>
              <span className="s-narrow text-[12px] text-white/50">{a.track.kicker}</span>
              <h2 className="s-display mt-2 text-[clamp(44px,7vw,96px)] [--w:118]">{a.track.title}</h2>
              <p className="mt-5 max-w-[32rem] text-[18px] font-medium leading-relaxed text-white/80 sm:text-[20px]">{a.track.text}</p>
            </motion.div>

            {/* 4: the ring */}
            <motion.div className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-0" style={{ opacity: s3, y: y3 }}>
              <span className="s-narrow text-[12px] text-white/50">{a.ring.kicker}</span>
              <h2 className="s-display mt-2 text-[clamp(38px,4.2vw,60px)] [--w:96]">{a.ring.title}</h2>
              <div className="mt-5 flex gap-6 sm:gap-10">
                {a.ring.stats.map((s) => (
                  <div key={s.l}>
                    <span className="s-display block text-[clamp(44px,5vw,76px)] [--w:100]">{s.v}</span>
                    <span className="mt-1 block text-[14px] font-semibold text-white/60">{s.l}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 max-w-[30rem] text-[17px] font-medium leading-relaxed text-white/75 sm:text-[18px]">{a.ring.text}</p>
            </motion.div>
          </div>
        </div>

        {/* scene counter */}
        <motion.div
          className="absolute bottom-6 right-[max(4vw,16px)] z-10 hidden items-center gap-3 text-[12px] font-bold text-white/50 sm:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: unlocked ? 1 : 0 }}
          transition={{ delay: 1.6 }}
        >
          <span className="tabular-nums text-white">0{stepN}</span>
          <span className="relative h-px w-24 bg-white/20">
            <motion.span className="absolute inset-y-0 left-0 w-full origin-left bg-white" style={{ scaleX: p }} />
          </span>
          <span className="tabular-nums">04</span>
        </motion.div>
      </div>
    </section>
  )
}

function ModRow({ text, line, index }: { text: string; line: MotionValue<number>; index: number }) {
  const scaleX = useTransform(line, [index * 0.15, index * 0.15 + 0.55], [0, 1])
  return (
    <li className="relative py-2.5 text-[14px] font-semibold text-white/80 sm:text-[15px]">
      <motion.i aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-white/30" style={{ scaleX }} />
      {text}
    </li>
  )
}

/* ---------------------------------------------------------------- 02 training */

function Training({ t }: { t: SecretDict }) {
  const e = t.edzes
  const videoRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: vp } = useScroll({ target: videoRef, offset: ['start end', 'center center'] })
  const inset = useTransform(vp, [0, 1], [16, 0])
  const clipPath = useMotionTemplate`inset(${inset}% ${inset}% ${inset}% ${inset}% round 24px)`
  const videoScale = useTransform(vp, [0, 1], [1.18, 1])

  const photosRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: pp } = useScroll({ target: photosRef, offset: ['start end', 'end start'] })
  const backY = useTransform(pp, [0, 1], [60, -60])
  const wideY = useTransform(pp, [0, 1], [90, -40])
  const darkY = useTransform(pp, [0, 1], [130, -40])
  const backReveal = useTransform(pp, [0, 0.35], [100, 0])
  const backClip = useMotionTemplate`inset(${backReveal}% 0 0 0 round 22px)`
  const wideReveal = useTransform(pp, [0.04, 0.34], [100, 0])
  const wideClip = useMotionTemplate`inset(0 ${wideReveal}% 0 0 round 22px)`
  const darkReveal = useTransform(pp, [0.1, 0.45], [100, 0])
  const darkClip = useMotionTemplate`inset(0 0 ${darkReveal}% 0 round 22px)`

  return (
    <section id="s-edzes" className="relative pt-[18svh]">
      <div className="mx-auto max-w-[1440px] px-[max(4vw,16px)]">
        <Label n={e.n} text={e.label} />
        <h2 className="mt-4">
          <span className="s-display s-outline block text-[clamp(28px,4.2vw,60px)]">
            <Kinetic text={e.pre} />
          </span>
          <span className="s-display block text-[clamp(52px,10vw,150px)] [--w:120]">
            <Kinetic text={e.title} stagger={0.05} />
          </span>
        </h2>
        <ScrollWords
          text={e.intro}
          className="mt-10 max-w-[52rem] text-[clamp(24px,3vw,44px)] font-bold leading-[1.15] tracking-[-0.03em]"
        />

        {/* the posing clip opens up from the middle while it scrolls into place */}
        <div ref={videoRef} className="mt-[12svh]">
          <motion.div className="relative aspect-[1080/594] overflow-hidden bg-[#111]" style={{ clipPath }}>
            <motion.div className="absolute inset-0" style={{ scale: videoScale }}>
              <VideoLoop src={physiqueMp4} poster={physiquePoster} label={e.videoLabel} className="h-full w-full object-cover" />
            </motion.div>
          </motion.div>
        </div>

        <dl className="mt-[10svh] grid grid-cols-2 border-t border-white/12 lg:grid-cols-4">
          {e.stats.map((st, i) => (
            <motion.div
              key={st.l}
              className="border-b border-white/12 py-6 pr-4 odd:border-r lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0 max-lg:[&:nth-child(even)]:pl-5"
              initial="h"
              whileInView="s"
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              variants={{ h: {}, s: { transition: { delayChildren: i * 0.1 } } }}
            >
              <dd className="block overflow-hidden">
                <motion.span
                  className="s-display block text-[clamp(44px,6vw,92px)] tabular-nums [--w:104]"
                  variants={{ h: { y: '105%' }, s: { y: '0%', transition: { duration: 1, ease } } }}
                >
                  {st.v}
                </motion.span>
              </dd>
              <motion.dt
                className="mt-2 text-[14px] font-semibold text-white/55 sm:text-[15px]"
                variants={{ h: { opacity: 0 }, s: { opacity: 1, transition: { duration: 0.8, delay: 0.25 } } }}
              >
                {st.l}
              </motion.dt>
            </motion.div>
          ))}
        </dl>

        {/* three photos drifting at different speeds; on phones the wide one sits on top */}
        <div ref={photosRef} className="s-gym-grid mx-auto mt-[14svh] max-w-[1000px]">
          <motion.div className="[grid-area:back]" style={{ y: backY }}>
            <motion.img
              src={gymBack}
              alt={e.backAlt}
              loading="lazy"
              className="aspect-[900/1812] w-full object-cover"
              style={{ clipPath: backClip }}
            />
          </motion.div>
          <motion.div className="[grid-area:wide]" style={{ y: wideY }}>
            <motion.img
              src={gymShirt}
              alt={e.shirtAlt}
              loading="lazy"
              className="aspect-[1400/801] w-full object-cover"
              style={{ clipPath: wideClip }}
            />
          </motion.div>
          <motion.div className="[grid-area:dark]" style={{ y: darkY }}>
            <motion.img
              src={gymDark}
              alt={e.darkAlt}
              loading="lazy"
              className="aspect-[900/960] w-full object-cover"
              style={{ clipPath: darkClip }}
            />
          </motion.div>
        </div>

        <WeightScale t={t} />
      </div>
    </section>
  )
}

/** 70–90 kg ruler: the ticks draw in, then today's range, then a line to the target range. */
function WeightScale({ t }: { t: SecretDict }) {
  const sc = t.edzes.scale
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 85%', 'center 45%'] })
  const MIN = 70
  const MAX = 90
  const pos = (kg: number) => ((kg - MIN) / (MAX - MIN)) * 100
  const ticks = Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i)

  // a little past both ends, so the 70 and 90 labels are not cut in half
  const tickReveal = useTransform(p, [0, 0.35], [100, -4])
  const tickClip = useMotionTemplate`inset(0 ${tickReveal}% 0 -4%)`
  const nowFill = useTransform(p, [0.3, 0.55], [0, 1])
  const bridge = useTransform(p, [0.55, 0.8], [0, 1])
  const targetFill = useTransform(p, [0.75, 1], [0, 1])
  const nowLabel = useTransform(p, [0.4, 0.55], [0, 1])
  const targetLabel = useTransform(p, [0.85, 1], [0, 1])

  return (
    <div ref={ref} className="mt-[22svh] pb-[16svh]">
      <p className="s-narrow text-[13px] text-white/60">{sc.kicker}</p>
      <h3 className="s-display mt-4 text-[clamp(40px,6vw,92px)] [--w:104]">
        <Kinetic text={sc.title} />
      </h3>

      <div className="relative mt-[10svh] select-none">
        {/* labels above the ranges */}
        <div className="relative h-16 sm:h-20">
          <motion.div className="absolute bottom-3 -translate-x-1/2 text-center" style={{ left: `${pos(76)}%`, opacity: nowLabel }}>
            <span className="s-narrow block text-[11px] text-white/55">{sc.now}</span>
            <span className="s-display block whitespace-nowrap text-[clamp(20px,2.4vw,32px)] [--w:100]">75–77 <span className="text-[0.55em] text-white/60">{sc.unit}</span></span>
          </motion.div>
          <motion.div className="absolute bottom-3 -translate-x-1/2 text-center" style={{ left: `${pos(82.5)}%`, opacity: targetLabel }}>
            <span className="s-narrow block text-[11px] text-white/55">{sc.target}</span>
            <span className="s-display block whitespace-nowrap text-[clamp(20px,2.4vw,32px)] [--w:100]">80–85 <span className="text-[0.55em] text-white/60">{sc.unit}</span></span>
          </motion.div>
        </div>

        {/* ranges */}
        <div className="relative h-3">
          <span aria-hidden className="absolute inset-y-0 left-0 right-0 bg-white/[0.06]" />
          <motion.span
            aria-hidden
            className="absolute inset-y-0 origin-left bg-white"
            style={{ left: `${pos(75)}%`, width: `${pos(77) - pos(75)}%`, scaleX: nowFill }}
          />
          <motion.span
            aria-hidden
            className="absolute top-1/2 h-px origin-left bg-white/60"
            style={{ left: `${pos(77)}%`, width: `${pos(80) - pos(77)}%`, scaleX: bridge }}
          />
          <motion.span
            aria-hidden
            className="absolute inset-y-0 origin-left border border-white bg-[repeating-linear-gradient(135deg,rgba(255,255,255,.35)_0_2px,transparent_2px_7px)]"
            style={{ left: `${pos(80)}%`, width: `${pos(85) - pos(80)}%`, scaleX: targetFill }}
          />
        </div>

        {/* the ruler */}
        <motion.div className="relative mt-3 h-10" style={{ clipPath: tickClip }}>
          {ticks.map((kg) => {
            const major = kg % 5 === 0
            return (
              <span key={kg} className="absolute top-0 -translate-x-1/2" style={{ left: `${pos(kg)}%` }}>
                <span className={`mx-auto block w-px ${major ? 'h-4 bg-white/70' : 'h-2 bg-white/30'}`} />
                {major && <span className="mt-1.5 block text-center text-[11px] font-semibold tabular-nums text-white/50">{kg}</span>}
              </span>
            )
          })}
        </motion.div>
      </div>

      <motion.p
        className="mt-12 max-w-[38rem] text-[17px] font-medium leading-relaxed text-white/70 sm:text-[19px]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 0.9, ease }}
      >
        {sc.note}
      </motion.p>
    </div>
  )
}

/* ---------------------------------------------------------------- 03 music */

function Music({ t }: { t: SecretDict }) {
  const z = t.zene
  const { lang } = useLang()
  const reduced = useReducedMotion()
  const countRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: cp } = useScroll({ target: countRef, offset: ['start end', 'center 45%'] })
  const minutes = useTransform(cp, [0.1, 1], [0, 143429])
  const [mins, setMins] = useState(reduced ? 143429 : 0)
  useMotionValueEvent(minutes, 'change', (v) => setMins(Math.round(v)))
  const fmt = new Intl.NumberFormat(lang === 'hu' ? 'hu-HU' : 'en-GB')
  const countW = useTransform(cp, [0.1, 1], [62, 112])
  const countVar = useMotionTemplate`${countW}`

  return (
    <section id="s-zene" className="relative pt-[18svh]">
      <div className="mx-auto max-w-[1440px] px-[max(4vw,16px)]">
        <Label n={z.n} text={z.label} />
        <h2 className="mt-4">
          <span className="s-display s-outline block text-[clamp(28px,4.2vw,60px)]">
            <Kinetic text={z.pre} />
          </span>
          <span className="s-display block text-[clamp(52px,10vw,150px)] [--w:120]">
            <Kinetic text={z.title} stagger={0.05} />
          </span>
        </h2>

        <div ref={countRef} className="mt-[12svh]">
          <motion.p className="s-display text-[clamp(52px,10.5vw,164px)] tabular-nums" style={{ '--w': countVar } as unknown as CSSProperties}>
            {fmt.format(mins)}
          </motion.p>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="s-narrow text-[13px] text-white">{z.minutes}</span>
            <span className="text-[16px] font-medium text-white/55">{z.top}</span>
          </div>
        </div>

        <motion.p
          className="mt-[14svh] max-w-[20ch] text-[clamp(30px,4.6vw,64px)] font-bold leading-[1.08] tracking-[-0.03em]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -12% 0px' }}
          transition={{ duration: 1, ease }}
        >
          {z.omni}
        </motion.p>
        <motion.p
          className="mt-6 max-w-[36rem] text-[18px] font-medium leading-relaxed text-white/70 sm:text-[21px]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -12% 0px' }}
          transition={{ duration: 1, ease, delay: 0.15 }}
        >
          {z.taste}
        </motion.p>
      </div>

      <div className="mt-[8svh] border-t border-white/10">
        {z.genres.map((g, i) => (
          <GenreRow key={g.name} name={g.name} bpm={g.bpm} label={z.bpm} index={i} />
        ))}
      </div>

      <ArtistZoom t={t} />

      <div className="mx-auto max-w-[1440px] px-[max(4vw,16px)] pb-[16svh] pt-[10svh]">
        <motion.a
          href={SPOTIFY_PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-6 rounded-[28px] border border-white/12 p-7 transition-colors hover:border-white/40 sm:flex-row sm:items-center sm:justify-between sm:p-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1, ease }}
        >
          <span className="flex items-center gap-6">
            <span className="s-eq text-white" style={{ '--beat': '0.42s', height: 40 } as CSSProperties} aria-hidden>
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>
              <span className="s-display block text-[clamp(32px,4.4vw,56px)] [--w:110]">{z.spotify.title}</span>
              <span className="mt-2 block text-[16px] font-medium text-white/60">{z.spotify.text}</span>
            </span>
          </span>
          <span className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-white px-6 text-[15px] font-extrabold text-black transition-transform group-hover:scale-[1.04] sm:self-auto">
            {z.spotify.btn}
            <ArrowUpRight size={18} strokeWidth={2.6} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </motion.a>
      </div>
    </section>
  )
}

function GenreRow({ name, bpm, label, index }: { name: string; bpm: number; label: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 55%'] })
  const from = index % 2 ? 28 : -28
  const x = useTransform(scrollYProgress, [0, 1], [`${from}vw`, '0vw'])
  const w = useTransform(scrollYProgress, [0, 1], [62, 125])
  const wVar = useMotionTemplate`${w}`
  const beat = `${(60 / bpm).toFixed(3)}s`
  return (
    <div ref={ref} className="relative overflow-hidden border-b border-white/10" style={{ '--beat': beat } as CSSProperties}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-[max(4vw,16px)] py-4 sm:py-6">
        <motion.span className="s-display block min-w-0 text-[clamp(30px,7vw,108px)]" style={{ x, '--w': wVar } as unknown as CSSProperties}>
          <span className="s-kick block">{name}</span>
        </motion.span>
        <span className="flex shrink-0 items-center gap-3 text-white/70">
          <span className="s-eq max-sm:hidden" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="text-right">
            <span className="s-display block text-[22px] tabular-nums sm:text-[28px] [--w:100]">{bpm}</span>
            <span className="block text-[11px] font-bold text-white/45">{label}</span>
          </span>
        </span>
      </div>
    </div>
  )
}

/** The artist's name, with the festival clip playing inside the letters; scrolling flies through the “I”. */
function ArtistZoom({ t }: { t: SecretDict }) {
  const z = t.zene
  const ref = useRef<HTMLElement>(null)
  const word = useRef<HTMLSpanElement>(null)
  const pivot = useRef<HTMLSpanElement>(null)
  const [origin, setOrigin] = useState('50% 50%')
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // exponential feel: slow at first, then rushing through
  const scale = useTransform(p, [0.12, 0.62], [0, 1], { clamp: true })
  const zoom = useTransform(scale, (v) => Math.pow(70, v * v))
  const maskOpacity = useTransform(p, [0.55, 0.64], [1, 0])
  const capOpacity = useTransform(p, [0.66, 0.76, 0.94, 1], [0, 1, 1, 0.6])
  const capY = useTransform(p, [0.66, 0.78], [40, 0])
  const favOpacity = useTransform(p, [0, 0.06, 0.16, 0.24], [0, 1, 1, 0])
  const dim = useTransform(p, [0.9, 1], [0, 0.6])

  // the zoom aims at the middle of the letter "I", so the screen fills with the video
  useLayoutEffect(() => {
    const measure = () => {
      const w = word.current
      const i = pivot.current
      if (!w || !i) return
      setOrigin(`${i.offsetLeft + i.offsetWidth / 2}px ${i.offsetTop + i.offsetHeight * 0.55}px`)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (word.current) ro.observe(word.current)
    void document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [])

  const letters = Array.from(z.artist.toUpperCase())
  const iIndex = letters.indexOf('I')

  return (
    <section id="s-artist" ref={ref} className="relative h-[330svh]" aria-label={`${z.fav}: ${z.artist}`}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <VideoLoop src={festivalMp4} poster={festivalPoster} label={z.videoLabel} className="absolute inset-0 h-full w-full object-cover" />
        {/* black sheet with see-through letters (multiply: white shows the video, black hides it) */}
        <motion.div aria-hidden className="absolute inset-0 grid place-items-center bg-black mix-blend-multiply" style={{ opacity: maskOpacity }}>
          <motion.span ref={word} className="s-display relative whitespace-nowrap text-[clamp(60px,17.5vw,310px)] text-white [--w:96]" style={{ scale: zoom, transformOrigin: origin }}>
            {letters.map((c, i) => (
              <span key={i} ref={i === iIndex ? pivot : undefined} className="inline-block">
                {c}
              </span>
            ))}
          </motion.span>
        </motion.div>
        <motion.div className="absolute inset-0 bg-black" style={{ opacity: dim }} />
        <motion.span className="s-narrow absolute left-1/2 top-[22%] -translate-x-1/2 text-[13px] text-white/70" style={{ opacity: favOpacity }}>
          {z.fav}
        </motion.span>
        <motion.div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-[max(4vw,16px)] pb-[8svh] pt-32" style={{ opacity: capOpacity }}>
          <motion.div className="mx-auto max-w-[1440px]" style={{ y: capY }}>
            <span className="s-narrow text-[12px] text-white/60">{z.fav}</span>
            <p className="s-display mt-2 text-[clamp(48px,9vw,140px)] [--w:118]">{z.artist}</p>
            <p className="mt-4 max-w-[30rem] text-[17px] font-medium leading-relaxed text-white/80 sm:text-[20px]">{z.live}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 04 gaming */

const CHAMP_ART: Record<string, { src: string; style: CSSProperties }> = {
  leblanc: { src: leblanc, style: { height: '106%', left: '50%', translate: '-50% 0' } },
  katarina: { src: katarina, style: { height: '100%', left: '50%', translate: '-58% 0' } },
  vladimir: { src: vladimir, style: { width: '160%', left: '50%', translate: '-50% 0' } },
  kassadin: { src: kassadin, style: { width: '134%', left: '50%', translate: '-50% 0' } },
}

type Gaming = SecretDict['gaming']

function Gaming({ t }: { t: SecretDict }) {
  const g = t.gaming
  const proofRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: pp } = useScroll({ target: proofRef, offset: ['start end', 'center 55%'] })
  const tilt = useTransform(pp, [0, 1], [32, 0])
  const lift = useTransform(pp, [0, 1], [120, 0])
  const ps = g.playstyle

  return (
    <section id="s-gaming" className="relative pt-[14svh]">
      <div className="mx-auto max-w-[1440px] px-[max(4vw,16px)]">
        <Label n={g.n} text={g.label} />
        <h2 className="s-display mt-5 max-w-[14ch] text-[clamp(48px,8.6vw,140px)] [--w:96]">
          <Kinetic text={g.title} stagger={0.03} />
        </h2>
        <dl className="mt-12 grid gap-0 border-t border-white/12 lg:grid-cols-4">
          {g.facts.map((f, i) => (
            <motion.div
              key={f.k}
              className="border-b border-white/12 py-5 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.9, ease, delay: i * 0.1 }}
            >
              <dt className="s-narrow text-[12px] text-white/50">{f.k}</dt>
              <dd className="mt-2 text-[19px] font-bold leading-snug sm:text-[21px]">{f.v}</dd>
            </motion.div>
          ))}
        </dl>

        {/* the university team he built and coached */}
        <div className="mt-[16svh]">
          <p className="s-narrow text-[13px] text-white/60">{g.team.kicker}</p>
          <ScrollWords
            text={g.team.story}
            className="mt-6 max-w-[58rem] text-[clamp(28px,3.8vw,56px)] font-bold leading-[1.12] tracking-[-0.03em]"
          />
          <motion.p
            className="mt-7 max-w-[36rem] text-[17px] font-medium leading-relaxed text-white/55 sm:text-[19px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.9, ease }}
          >
            {g.team.note}
          </motion.p>
          <div className="mt-[10svh] grid gap-14 md:grid-cols-3 md:gap-8">
            {g.team.groups.map((group, i) => (
              <TeamGroup key={group.name} group={group} index={i} />
            ))}
          </div>
        </div>

        <div ref={proofRef} className="mt-[16svh] [perspective:1400px]">
          <p className="s-narrow text-[13px] text-white/60">{g.proof}</p>
          <motion.img
            src={challenger}
            alt={g.proofAlt}
            loading="lazy"
            className="mt-5 w-full rounded-[20px] border border-white/10"
            style={{ rotateX: tilt, y: lift, transformOrigin: '50% 100%' }}
          />
        </div>

        <div className="mt-[16svh]">
          <h3 className="s-display text-[clamp(44px,7vw,110px)] [--w:110]">
            <Kinetic text={g.champsTitle} />
          </h3>
          <p className="mt-4 text-[17px] font-medium text-white/60">
            {g.champsSub}
          </p>
        </div>
        <div className="mt-[14svh] grid grid-cols-2 gap-x-4 gap-y-[14svh] sm:gap-x-6 lg:grid-cols-4 lg:gap-y-0">
          {g.champs.map((c, i) => (
            <ChampCard key={c.id} id={c.id} name={c.name} title={c.title} tag={c.tag} index={i} />
          ))}
        </div>

        {/* what the champion pool says about the player */}
        <div className="mt-[18svh]">
          <p className="s-narrow text-[13px] text-white/60">{ps.kicker}</p>
          <h3 className="s-display mt-4 max-w-[17ch] text-[clamp(40px,6.4vw,100px)] [--w:100]">
            <Kinetic text={ps.title} stagger={0.025} />
          </h3>
          <ScrollWords
            text={ps.lead}
            className="mt-8 max-w-[46rem] text-[clamp(22px,2.4vw,34px)] font-bold leading-[1.25] tracking-[-0.02em]"
          />
          <div className="mt-[8svh] border-b border-white/12">
            {ps.traits.map((tr, i) => (
              <TraitRow key={tr.k} trait={tr} index={i} />
            ))}
          </div>
        </div>
        <p className="mt-20 max-w-[60rem] text-[11px] leading-relaxed text-white/30">{t.riot}</p>
      </div>
    </section>
  )
}

/** A paragraph that lights up word by word while it scrolls through the screen. */
function ScrollWords({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {reduced
        ? text
        : words.map((w, i) => (
            <Fragment key={i}>
              <ScrollWord p={scrollYProgress} from={i / words.length} to={(i + 1) / words.length}>
                {w}
              </ScrollWord>
              {i < words.length - 1 && ' '}
            </Fragment>
          ))}
    </p>
  )
}

function ScrollWord({ p, from, to, children }: { p: MotionValue<number>; from: number; to: number; children: string }) {
  const opacity = useTransform(p, [from, to], [0.14, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

/** One coaching topic (micro, macro, team): a line draws in, then the points follow one by one. */
function TeamGroup({ group, index }: { group: Gaming['team']['groups'][number]; index: number }) {
  return (
    <motion.div
      className="group relative pt-6"
      initial="h"
      whileInView="s"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      variants={{ h: {}, s: { transition: { staggerChildren: 0.07, delayChildren: index * 0.14 } } }}
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/12" />
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left bg-white"
        variants={{ h: { scaleX: 0 }, s: { scaleX: 1, transition: { duration: 1.3, ease } } }}
      />
      <div className="flex items-baseline justify-between gap-4">
        <span className="block overflow-hidden pt-[0.2em]">
          <motion.span
            className="s-display block text-[clamp(44px,5.4vw,80px)] transition-[font-variation-settings] duration-700 [--w:88] group-hover:[--w:125]"
            variants={{ h: { y: '105%' }, s: { y: '0%', transition: { duration: 1, ease } } }}
          >
            {group.name}
          </motion.span>
        </span>
        <span className="s-narrow text-[12px] text-white/40">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <motion.p className="mt-1 text-[15px] font-medium text-white/50" variants={{ h: { opacity: 0 }, s: { opacity: 1, transition: { duration: 0.8 } } }}>
        {group.sub}
      </motion.p>
      <ul className="mt-6">
        {group.items.map((it, i) => (
          <motion.li
            key={it}
            className="flex items-baseline gap-3 border-b border-white/8 py-3 text-[16px] font-semibold text-white/85 sm:text-[17px]"
            variants={{ h: { opacity: 0, x: -24 }, s: { opacity: 1, x: 0, transition: { duration: 0.8, ease } } }}
          >
            <span className="s-narrow w-6 shrink-0 text-[11px] text-white/35">{String(i + 1).padStart(2, '0')}</span>
            {it}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}

/** A playstyle trait: its word widens and slides in as the row scrolls up, a line draws above it. */
function TraitRow({ trait, index }: { trait: Gaming['playstyle']['traits'][number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 55%'] })
  const w = useTransform(scrollYProgress, [0, 1], [58, 104])
  const wVar = useMotionTemplate`${w}`
  const x = useTransform(scrollYProgress, [0, 1], ['-8%', '0%'])
  const fade = useTransform(scrollYProgress, [0, 0.6], [0, 1])
  return (
    <div ref={ref} className="relative grid gap-3 py-8 sm:py-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)_minmax(0,0.42fr)] lg:items-baseline lg:gap-10">
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/12" />
      <motion.span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-white" style={{ scaleX: scrollYProgress }} />
      <div className="flex min-w-0 items-baseline gap-4">
        <span className="s-narrow text-[12px] text-white/40">{String(index + 1).padStart(2, '0')}</span>
        <motion.span className="s-display block text-[clamp(36px,4.6vw,76px)]" style={{ '--w': wVar, x } as unknown as CSSProperties}>
          {trait.k}
        </motion.span>
      </div>
      <motion.p className="max-w-[34rem] text-[17px] font-medium leading-relaxed text-white/75 sm:text-[19px]" style={{ opacity: fade }}>
        {trait.v}
      </motion.p>
      <motion.span className="s-narrow text-[12px] leading-relaxed text-white/45 lg:text-right" style={{ opacity: fade }}>
        {trait.by}
      </motion.span>
    </div>
  )
}

function ChampCard({ id, name, title, tag, index }: { id: string; name: string; title: string; tag: string; index: number }) {
  const art = CHAMP_ART[id]
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const [hover, setHover] = useState(false)
  const centred = useInView(ref, { margin: '-38% 0px -38% 0px' })
  const on = fine ? hover : centred
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end 70%'] })
  const rise = useTransform(scrollYProgress, [0, 1], [`${24 + index * 6}%`, '0%'])
  const cardY = useTransform(scrollYProgress, [0, 1], [80 + index * 30, 0])

  return (
    <motion.div
      ref={ref}
      className="s-champ group relative"
      data-on={on}
      style={{ y: cardY }}
      onPointerEnter={() => fine && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      {/* sides and bottom are cut by the card, the top is open so the champion can lean out of it */}
      <div className="@container relative aspect-[3/4] [clip-path:inset(-40%_0_0_0_round_22px)]">
        <div className="absolute inset-0 rounded-[22px] border border-white/10 bg-[#121212] transition-colors duration-500 group-data-[on=true]:border-white/30 group-data-[on=true]:bg-[#1a1a1a]" />
        <span
          aria-hidden
          className="s-display s-outline absolute left-1/2 top-[7%] -translate-x-1/2 whitespace-nowrap text-[21cqw] opacity-40 transition-opacity duration-500 [--w:70] group-data-[on=true]:opacity-80"
        >
          {name}
        </span>
        <motion.div className="absolute inset-0" style={{ y: rise }}>
          <img src={art.src} alt="" loading="lazy" className="s-champ-img absolute bottom-0 max-w-none" style={art.style} />
        </motion.div>
      </div>
      <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
        <span className="s-display text-[clamp(22px,2.4vw,32px)] transition-[font-variation-settings] duration-500 [--w:96] group-data-[on=true]:[--w:125]">{name}</span>
        <span className="text-[12px] font-semibold text-white/45">{title}</span>
      </div>
      <span className="s-narrow mt-2 block text-[11px] text-white/45 transition-colors duration-500 group-data-[on=true]:text-white">{tag}</span>
    </motion.div>
  )
}

/* ---------------------------------------------------------------- outro */

function Outro({ t }: { t: SecretDict }) {
  return (
    <section className="relative overflow-hidden pb-24 pt-[22svh] text-center">
      <div className="mx-auto max-w-[1440px] px-[max(4vw,16px)]">
        <h2 className="s-display text-[clamp(44px,9vw,150px)] [--w:104]">
          <Kinetic text={t.outro.title} />
        </h2>
        <p className="mt-6 text-[18px] font-medium text-white/60">{t.outro.sub}</p>
        <motion.button
          type="button"
          onClick={closeSecret}
          className="mt-10 inline-flex h-14 items-center gap-2.5 rounded-full bg-white px-7 text-[16px] font-extrabold text-black"
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          <ArrowLeft size={19} strokeWidth={2.6} />
          {t.back}
        </motion.button>
      </div>
      <div className="mt-[14svh] border-y border-white/10 py-4">
        <VelocityMarquee items={Array(4).fill(t.outro.marquee)} speed={2.4} itemClassName="s-display s-outline text-[clamp(30px,5vw,64px)] [--w:90]" />
      </div>
    </section>
  )
}
