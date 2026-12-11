import type { MouseEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Download, FileText, Moon, Sun } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { contact } from '../lib/content'
import { toggleTheme, useTheme } from '../lib/theme'

/** Sun / moon button. Follows the system until clicked. */
export function ThemeToggle() {
  const { t } = useLang()
  const theme = useTheme()
  const label = theme === 'dark' ? t.nav.toLight : t.nav.toDark
  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-rule transition-colors hover:border-ink sm:size-10"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          className="grid place-items-center"
          initial={{ y: 14, rotate: -60, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -14, rotate: 60, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          {theme === 'dark' ? <Moon size={17} strokeWidth={2.2} /> : <Sun size={18} strokeWidth={2.2} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

/** CV pill: the left part opens the PDF in a new tab, the right part downloads it. */
export function CvButton() {
  const { t } = useLang()
  const part = 'flex items-center transition-[background-color] duration-200 hover:bg-[color-mix(in_srgb,var(--bg)_16%,transparent)]'
  return (
    <div className="flex h-9 shrink-0 items-stretch overflow-hidden rounded-full bg-ink text-[13px] font-bold text-bg sm:h-10">
      <a href={contact.cv} target="_blank" rel="noopener" aria-label={t.nav.cvOpen} title={t.nav.cvOpen} className={`${part} gap-1.5 pl-3 pr-2 sm:pl-3.5 sm:pr-2.5`}>
        <FileText size={15} strokeWidth={2.2} className="hidden sm:block" />
        {t.nav.cv}
      </a>
      <span aria-hidden className="my-2 w-px bg-bg/30" />
      <a href={contact.cv} download={contact.cvFile} aria-label={t.nav.cvDownload} title={t.nav.cvDownload} className={`${part} pl-2 pr-3 sm:pr-3.5`}>
        <Download size={15} strokeWidth={2.4} />
      </a>
    </div>
  )
}
