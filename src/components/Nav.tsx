import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { FileText, Mail, Phone } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { contact, sectionIds, type Lang } from '../lib/content'
import { useActiveSection } from '../lib/hooks'
import { lockScroll, scrollToId } from '../lib/scroll'
import { LinkedInIcon, Selection } from './ui'
import { CvButton, ThemeToggle } from './Controls'

export function LangToggle({ id, inverted = false }: { id: string; inverted?: boolean }) {
  const { lang, setLang } = useLang()
  return (
    <div
      role="group"
      aria-label={lang === 'hu' ? 'Nyelv' : 'Language'}
      className={`relative flex rounded-full border p-1 text-[13px] font-bold ${inverted ? 'border-band-rule' : 'border-rule'}`}
    >
      {(['hu', 'en'] as Lang[]).map((l) => {
        const on = lang === l
        return (
          <button key={l} type="button" aria-pressed={on} onClick={() => setLang(l)} className="relative min-h-8 min-w-9 rounded-full px-2 sm:min-h-9 sm:min-w-11 sm:px-3">
            {on && (
              <motion.span
                layoutId={`lang-pill-${id}`}
                className={`absolute inset-0 rounded-full ${inverted ? 'bg-band-ink' : 'bg-ink'}`}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span
              className={`relative transition-colors ${
                on ? (inverted ? 'text-band' : 'text-bg') : inverted ? 'text-band-muted hover:text-band-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {l.toUpperCase()}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export function Nav() {
  const { t, lang } = useLang()
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30 })
  const burgerRef = useRef<HTMLButtonElement>(null)

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 8))

  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => {
    if (open) {
      setOpen(false)
      lockScroll(false)
      burgerRef.current?.focus()
      setTimeout(() => scrollToId(id), 120)
    } else scrollToId(id)
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        {t.nav.skip}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
          open ? 'border-b border-transparent bg-transparent' : scrolled ? 'border-b border-rule bg-bg/85 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <div className="wrap flex h-[68px] items-center gap-3 xl:gap-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              go('top')
            }}
            aria-label={t.nav.home}
            className="group flex shrink-0 items-center gap-3"
          >
            <span className="relative shrink-0">
              <span className="relative block size-10 overflow-hidden rounded-full bg-bg2 ring-1 ring-rule transition-[box-shadow] duration-300 group-hover:ring-2 group-hover:ring-accent">
              <picture>
                <source srcSet="./keve.webp" type="image/webp" />
                <img
                  draggable={false}
                  src="./keve.jpg"
                  alt=""
                  width={80}
                  height={80}
                  className="h-full w-full scale-110 object-cover grayscale transition-[filter,transform] duration-500 group-hover:scale-125 group-hover:grayscale-0"
                />
              </picture>
              </span>
              {/* "available" status: a slow, quiet pulse */}
              <span className="absolute -bottom-0.5 -right-0.5 flex size-3.5" title={t.nav.available}>
                <span className="absolute inset-0 animate-[ping_2.6s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-ok opacity-60" />
                <span className="relative size-3.5 rounded-full border-2 border-bg bg-ok" />
              </span>
            </span>
            <span className="hidden text-[15px] font-bold leading-tight sm:block xl:hidden 2xl:block">{lang === 'hu' ? 'Tóth Keve Máté' : 'Keve Máté Tóth'}</span>
          </a>

          {/* desktop: a selection frame jumps to the active section */}
          <nav aria-label="Main" className="hidden flex-1 justify-center xl:flex">
            <ul className="flex items-center gap-0.5 2xl:gap-1">
              {sectionIds.map((id) => {
                const on = id === active
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        go(id)
                      }}
                      aria-current={on ? 'true' : undefined}
                      className="relative block whitespace-nowrap px-3 py-2 text-[14px] font-semibold 2xl:px-4"
                    >
                      {on && (
                        <motion.span layoutId="nav-selection" className="absolute inset-0" transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
                          <Selection instant handleSize={7} />
                        </motion.span>
                      )}
                      <span className={`relative transition-colors ${on ? 'text-ink' : 'text-muted hover:text-ink'}`}>{t.nav[id]}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2.5 xl:ml-0">
            <LangToggle id="header" />
            <ThemeToggle />
            <CvButton />
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              className="relative grid size-10 shrink-0 place-items-center rounded-full border border-rule text-ink transition-colors hover:border-ink sm:size-11 xl:hidden"
            >
              <motion.span
                className="absolute h-[2px] w-5 rounded-full bg-current"
                animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
              />
              <motion.span
                className="absolute h-[2px] w-5 rounded-full bg-current"
                animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
              />
            </button>
          </div>
        </div>

        {/* a soft light that keeps travelling along the bottom edge */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-px overflow-hidden" style={{ opacity: open ? 0 : 1 }}>
          <span className="nav-sheen absolute inset-y-0 left-0 w-1/3" />
        </span>

        {/* reading progress */}
        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-accent"
          style={{ scaleX: progress, opacity: open ? 0 : 1 }}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            className="fixed inset-0 z-40 bg-bg xl:hidden"
            initial={{ clipPath: 'circle(0px at calc(100% - 42px) 34px)' }}
            animate={{ clipPath: 'circle(160% at calc(100% - 42px) 34px)' }}
            exit={{ clipPath: 'circle(0px at calc(100% - 42px) 34px)' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="wrap flex h-full flex-col overflow-y-auto pb-8 pt-[92px]">
              <ul>
                {sectionIds.map((id, i) => {
                  const on = id === active
                  return (
                    <motion.li
                      key={id}
                      className="relative"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.28 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <motion.span
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-px origin-left bg-rule"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      />
                      <a
                        href={`#${id}`}
                        onClick={(e) => {
                          e.preventDefault()
                          go(id)
                        }}
                        aria-current={on ? 'true' : undefined}
                        className="flex items-center py-3.5"
                      >
                        <span className="relative px-2 text-[clamp(30px,9vw,44px)] font-extrabold leading-tight tracking-[-0.025em]">
                          {on && <Selection delay={0.5} handleSize={8} />}
                          {t.nav[id]}
                        </span>
                      </a>
                    </motion.li>
                  )
                })}
              </ul>
              <motion.div
                data-nosnippet=""
                className="mt-auto space-y-3 pt-8 text-[15px]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 py-1 font-semibold">
                  <Mail size={18} /> {contact.email}
                </a>
                <a href={contact.phoneHref} className="flex items-center gap-3 py-1 font-semibold">
                  <Phone size={18} /> {contact.phone}
                </a>
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 py-1 font-semibold">
                  <LinkedInIcon size={18} /> {contact.linkedinLabel}
                </a>
                <a href={contact.cv} target="_blank" rel="noopener" className="flex items-center gap-3 py-1 font-semibold">
                  <FileText size={18} /> {t.nav.cvMenu}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
