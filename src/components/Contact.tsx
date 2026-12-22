import { useState, type FormEvent, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { ArrowUp, ArrowUpRight, Check, Copy, Download, FileText, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { contact } from '../lib/content'
import { scrollToId } from '../lib/scroll'
import { Handle, LinkedInIcon, Magnetic, Reveal, SplitHeading, easeOut } from './ui'
import { LangToggle } from './Nav'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 border-b border-band-rule py-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-band-rule">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold text-band-muted">{label}</p>
        <div className="text-[clamp(16px,1.8vw,19px)] font-bold">{children}</div>
      </div>
    </div>
  )
}

export function Contact() {
  const { t } = useLang()
  const c = t.contact
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [error, setError] = useState(false)

  const onCopy = async () => {
    if (await copyText(contact.email)) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!msg.trim()) {
      setError(true)
      return
    }
    setError(false)
    const body = `${msg.trim()}\n\n${name.trim()}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(c.form.subject)}&body=${encodeURIComponent(body)}`
  }

  const cvLink =
    'inline-flex min-h-10 items-center gap-1.5 rounded-full border border-band-rule px-4 text-[14px] font-semibold text-band-ink transition-colors hover:border-band-ink'

  const field =
    'w-full rounded-2xl border-2 border-band-rule bg-white/[0.04] px-4 text-[16px] text-band-ink placeholder:text-band-muted/70 outline-none transition-colors focus:border-accent'

  return (
    <section id="contact" className="relative overflow-clip bg-band pt-[clamp(72px,10vw,140px)] text-band-ink">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal className="mb-5 flex items-center gap-3" y={12}>
              <Handle filled size={9} />
              <span className="text-[15px] font-semibold text-[#8aa4ff]">{c.label}</span>
            </Reveal>
            <SplitHeading text={c.title} className="text-[clamp(56px,11vw,132px)] font-extrabold leading-[0.95] tracking-[-0.045em]" />
            <Reveal delay={0.15} as="p" className="mt-6 max-w-xl text-[18px] leading-relaxed text-band-muted">
              {c.text}
            </Reveal>

            {/* data-nosnippet: Google may not quote these details in its snippets or AI Overviews */}
            <Reveal delay={0.2} className="mt-10 border-t border-band-rule">
              <div data-nosnippet="">
                <Row icon={<Mail size={18} />} label={c.labels.email}>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <a href={`mailto:${contact.email}`} className="break-all underline-offset-4 hover:underline">
                      {contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={onCopy}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-band-rule px-3 text-[13px] font-semibold text-band-muted transition-colors hover:border-band-ink hover:text-band-ink"
                    >
                      {copied ? <Check size={14} className="text-[#8aa4ff]" /> : <Copy size={14} />}
                      <span aria-live="polite">{copied ? c.copied : c.copy}</span>
                    </button>
                  </div>
                </Row>
                <Row icon={<Phone size={18} />} label={c.labels.phone}>
                  <a href={contact.phoneHref} className="whitespace-nowrap underline-offset-4 hover:underline">
                    {contact.phone}
                  </a>
                </Row>
                <Row icon={<LinkedInIcon size={17} />} label={c.labels.linkedin}>
                  <a href={contact.linkedin} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                    {contact.linkedinLabel}
                    <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </Row>
                <Row icon={<MapPin size={18} />} label={c.labels.location}>
                  {c.location}
                </Row>
                <Row icon={<FileText size={18} />} label={c.labels.cv}>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a href={contact.cv} target="_blank" rel="noopener" className={cvLink}>
                      <ArrowUpRight size={15} /> {c.cvOpen}
                    </a>
                    <a href={contact.cv} download={contact.cvFile} className={cvLink}>
                      <Download size={15} /> {c.cvDownload}
                    </a>
                  </div>
                </Row>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-5 lg:pt-24">
            <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-band-rule bg-white/[0.03] p-6 sm:p-8">
              <h3 className="mb-6 text-[22px] font-extrabold">{c.form.title}</h3>
              <label className="mb-2 block text-[14px] font-semibold text-band-muted" htmlFor="cf-name">
                {c.form.name}
              </label>
              <input id="cf-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${field} mb-5 h-13`} />
              <label className="mb-2 block text-[14px] font-semibold text-band-muted" htmlFor="cf-msg">
                {c.form.message}
              </label>
              <textarea
                id="cf-msg"
                value={msg}
                onChange={(e) => {
                  setMsg(e.target.value)
                  if (error) setError(false)
                }}
                rows={5}
                aria-invalid={error}
                aria-describedby="cf-hint"
                className={`${field} resize-y py-3 ${error ? 'border-danger' : ''}`}
              />
              <p id="cf-hint" className={`mt-2 text-[13px] ${error ? 'font-semibold text-[#ff8a84]' : 'text-band-muted'}`}>
                {error ? c.form.required : c.form.hint}
              </p>
              <Magnetic className="mt-6 block w-full sm:w-auto sm:inline-block" strength={0.2}>
                <button
                  type="submit"
                  className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-band-ink px-7 text-[16px] font-bold text-band sm:w-auto"
                >
                  {c.form.send}
                  <Send size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                </button>
              </Magnetic>
            </form>
            <p className="mt-4 text-[14px] text-band-muted">{c.references}</p>
          </Reveal>
        </div>
      </div>

      {/* oversized wordmark */}
      <div aria-hidden className="wrap mt-24 overflow-hidden">
        <motion.p
          className="select-none whitespace-nowrap text-center text-[clamp(40px,10.4vw,150px)] font-extrabold leading-[0.85] tracking-[-0.055em] text-transparent [-webkit-text-stroke:1px_var(--band-muted)]"
          initial={{ y: '60%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 0.55 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: easeOut }}
        >
          {t.hero.name.join(" ")}
        </motion.p>
      </div>

      <footer className="wrap flex flex-col gap-6 border-t border-band-rule py-10 text-[14px] text-band-muted sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-bold text-band-ink">© 2026 Tóth Keve Máté</p>
          <p>{t.footer.built}</p>
        </div>
        <div className="flex items-center gap-3">
          <LangToggle id="footer" inverted />
          <button
            type="button"
            onClick={() => scrollToId('top')}
            className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-band-rule px-4 font-semibold text-band-ink transition-colors hover:border-band-ink"
          >
            {t.footer.top}
            <ArrowUp size={16} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </footer>
    </section>
  )
}
