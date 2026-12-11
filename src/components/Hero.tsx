import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { scrollToId } from '../lib/scroll'
import { HeroCanvas } from './HeroCanvas'
import { Counter, Handle, Magnetic, easeOut } from './ui'

export function Hero({ ready }: { ready: boolean }) {
  const { t, lang } = useLang()
  const [role, setRole] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const mapY = useTransform(scrollYProgress, [0, 1], [0, 110])
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -50])

  useEffect(() => {
    if (!ready) return
    const id = setInterval(() => setRole((r) => (r + 1) % t.hero.roles.length), 2600)
    return () => clearInterval(id)
  }, [ready, t.hero.roles.length])

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay, ease: easeOut },
  })

  return (
    <section id="top" ref={ref} className="relative overflow-clip pb-4 pt-[104px] sm:pt-[120px]">
      <div aria-hidden className="canvas-grid pointer-events-none absolute inset-0" />
      <div className="wrap relative">
        <div className="hero-grid">
          {/* title */}
          <motion.div style={{ gridArea: 'title', y: titleY }} className="lg:self-end">
            <motion.p
              {...fade(0)}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-rule bg-bg px-4 py-2 text-[13px] font-semibold"
            >
              <span className="relative flex size-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
              </span>
              {t.hero.status}
            </motion.p>
            <motion.p {...fade(0.08)} className="mb-2 text-[18px] font-medium text-muted">
              {t.hero.hello}
            </motion.p>
            <h1 key={lang} className="text-[clamp(56px,11.5vw,124px)] font-extrabold leading-[0.9] tracking-[-0.045em]">
              {t.hero.name.map((w, i) => (
                <span key={w} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={{ y: '105%' }}
                    animate={ready ? { y: '0%' } : {}}
                    transition={{ duration: 1.1, delay: 0.12 + i * 0.1, ease: easeOut }}
                  >
                    {w}
                    {i === t.hero.name.length - 1 && <span className="text-accent">.</span>}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div {...fade(0.4)} className="mt-6 flex h-9 items-center gap-3 text-[clamp(20px,2.4vw,26px)] font-bold">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${lang}-${role}`}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                  transition={{ duration: 0.45, ease: easeOut }}
                >
                  <Handle filled size={12} />
                  {t.hero.roles[role]}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* picture */}
          <motion.div style={{ gridArea: 'map', y: mapY }} className="my-14 lg:my-0 lg:self-center">
            <HeroCanvas ready={ready} />
          </motion.div>

          {/* body */}
          <div style={{ gridArea: 'body' }} className="lg:mt-10">
            <motion.p {...fade(0.55)} className="max-w-[34rem] text-[17px] leading-relaxed text-muted sm:text-[18px]">
              {t.hero.intro}
            </motion.p>
            <motion.p {...fade(0.6)} className="mt-4 flex items-center gap-2 text-[15px] font-semibold">
              <MapPin size={17} className="text-muted" /> {t.contact.location}
            </motion.p>
            <motion.div {...fade(0.7)} className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href="#service"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId('service')
                  }}
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-7 pr-2 text-[16px] font-bold text-bg"
                >
                  {t.hero.ctaPrimary}
                  <span className="grid size-10 place-items-center overflow-hidden rounded-full bg-bg text-ink">
                    <ArrowDown size={18} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-y-1" />
                  </span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId('contact')
                  }}
                  className="group inline-flex h-14 items-center gap-2 rounded-full border-2 border-rule px-7 text-[16px] font-bold transition-colors hover:border-ink"
                >
                  {t.hero.ctaSecondary}
                  <ArrowUpRight size={18} strokeWidth={2.5} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        {/* stats */}
        <motion.dl
          {...fade(0.85)}
          className="mt-16 grid grid-cols-3 gap-4 border-t border-rule pt-8 sm:gap-8 lg:mt-20 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto]"
        >
          {t.hero.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1">
              <dt className="text-[13px] leading-snug text-muted sm:text-[15px]">{s.label}</dt>
              <dd className="text-[clamp(36px,6vw,60px)] font-extrabold leading-none tracking-[-0.03em]">
                <Counter to={s.n} suffix={s.suffix} />
              </dd>
            </div>
          ))}
          <div aria-hidden className="hidden items-end gap-3 text-[13px] font-semibold text-muted lg:flex">
            <span>{t.hero.scroll}</span>
            <span className="relative block h-12 w-[26px] rounded-full border-2 border-rule">
              <motion.span
                className="absolute left-1/2 top-2 size-[7px] -translate-x-1/2 rounded-full bg-ink"
                animate={{ y: [0, 18, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </div>
        </motion.dl>
      </div>
    </section>
  )
}
