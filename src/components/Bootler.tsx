import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AppWindow, BookOpen, Clipboard, Command, Download, Ghost, KeyRound, PanelTop, Play, RefreshCw, Search, ShieldCheck, Sparkles, Trash2 } from 'lucide-react'
import { useLang } from '../lib/i18n'
import latest from '../lib/bootlerRelease'
import { hu as newsHu } from '../bootler/news'
import { Reveal, SectionHead } from './ui'

/** The newest release. Tools/kiadas.sh in the Bootler project writes bootlerRelease.ts and public/bootler/update.json,
 * which installed apps check for updates. New users download the DMG; installed apps update from the signed zip. */
const base = './bootler/'
const icons = { search: Search, ai: Sparkles, clipboard: Clipboard, windows: AppWindow, trash: Trash2, ghost: Ghost, keys: Command, notch: PanelTop }

function Demo() {
  const v = useLang().t.bootler.video
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  return (
    <figure className="overflow-hidden rounded-2xl border border-rule bg-card">
      <div className="relative aspect-video bg-black">
        <video
          ref={video}
          src={`${base}video/bootler.mp4`}
          poster={`${base}video/bootler.jpg`}
          aria-label={v.label}
          controls={started}
          preload="none"
          playsInline
          onPlay={() => setStarted(true)}
          className="absolute inset-0 h-full w-full"
        />
        {!started && (
          <button type="button" aria-label={v.play} onClick={() => void video.current?.play()} className="group absolute inset-0 grid cursor-pointer place-items-end p-4 sm:p-8">
            <span className="grid size-14 place-items-center rounded-full bg-accent text-white transition-transform group-hover:scale-110 sm:size-20">
              <Play className="size-6 translate-x-[8%] sm:size-8" fill="currentColor" strokeWidth={0} />
            </span>
          </button>
        )}
      </div>
      <figcaption className="px-5 py-3 text-[13px] text-muted">{v.note}</figcaption>
    </figure>
  )
}

export function Bootler() {
  const { t, lang } = useLang()
  const n = t.bootler
  const [shot, setShot] = useState(n.tabs[0].id)
  const mb = (latest.dmgSize / 1e6).toLocaleString(lang === 'hu' ? 'hu-HU' : 'en-US', { maximumFractionDigits: 1 })
  const top = latest.news[0]
  const news = lang === 'hu' ? (newsHu[top.version] ?? top) : top

  return (
    <section id="bootler" className="band relative">
      <div className="wrap">
        <SectionHead label={n.label} title={n.title} intro={n.intro} />

        <Reveal className="mb-5">
          <Demo />
        </Reveal>

        <div className="grid items-start gap-5 lg:grid-cols-12">
          <div className="grid gap-5 lg:col-span-8">
            <Reveal>
              <figure className="overflow-hidden rounded-2xl border border-rule bg-card">
                <div role="tablist" aria-label={n.label} className="flex flex-wrap gap-1 border-b border-rule p-2">
                  {n.tabs.map((tab) => {
                    const on = tab.id === shot
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={on}
                        aria-controls="bootler-shot"
                        onClick={() => setShot(tab.id)}
                        className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${on ? 'bg-ink text-bg' : 'text-muted hover:text-ink'}`}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>
                <div id="bootler-shot" role="tabpanel" className="relative aspect-[8/5] overflow-hidden bg-[#0d0e11]">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={shot}
                      src={`${base}shots/${shot}.jpg`}
                      alt={n.tabs.find((x) => x.id === shot)?.alt}
                      width={1600}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    />
                  </AnimatePresence>
                </div>
                <figcaption className="px-5 py-3 text-[13px] text-muted">{n.shotNote}</figcaption>
              </figure>
            </Reveal>

            <Reveal>
              <article className="rounded-2xl border border-rule bg-card p-6 sm:p-7">
                <h3 className="text-[18px] font-bold">
                  {n.newsTitle} {top.version}
                </h3>
                <p className="mb-4 text-[14px] text-muted">{news.title}</p>
                <ul className="space-y-2.5 text-[15px] leading-relaxed">
                  {news.items.map((x) => (
                    <li key={x} className="flex gap-3">
                      <span aria-hidden className="mt-[10px] size-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>

          <div className="grid gap-5 lg:col-span-4">
            <Reveal delay={0.1}>
              <article className="rounded-2xl border border-rule bg-card p-6 sm:p-7">
                <div className="mb-6 flex items-center gap-4">
                  <img src={`${base}icon.png`} alt="" width={64} height={64} className="size-16" />
                  <div>
                    <h3 className="text-[22px] font-extrabold leading-tight tracking-[-0.01em]">Bootler</h3>
                    <p className="text-[14px] text-muted">
                      {n.version} {latest.version}
                    </p>
                  </div>
                </div>
                <a
                  href={base + latest.dmg}
                  download
                  className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-accent px-7 text-[16px] font-bold text-white transition hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Download size={19} strokeWidth={2.4} />
                  {n.download}
                </a>
                <p className="mt-3 text-center text-[13px] text-muted">
                  {n.needs}, {mb} MB
                </p>
                <a href={base} className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full border border-rule px-6 text-[15px] font-bold transition-colors hover:border-ink">
                  <BookOpen size={17} strokeWidth={2.2} />
                  {n.guide}
                </a>
                <ul className="mt-6 space-y-3 border-t border-rule pt-5 text-[14px]">
                  <li className="flex gap-3">
                    <RefreshCw size={17} className="mt-[3px] shrink-0 text-accent" />
                    <span>{n.updates}</span>
                  </li>
                  <li className="flex gap-3">
                    <ShieldCheck size={17} className="mt-[3px] shrink-0 text-accent" />
                    <span>{n.privacy}</span>
                  </li>
                  <li className="flex gap-3">
                    <KeyRound size={17} className="mt-[3px] shrink-0 text-accent" />
                    <span>{n.ai}</span>
                  </li>
                </ul>
              </article>
            </Reveal>

            <Reveal delay={0.15}>
              <article className="rounded-2xl border border-rule bg-card p-6 sm:p-7">
                <h3 className="mb-4 text-[18px] font-bold">{n.installTitle}</h3>
                <ol className="space-y-4">
                  {n.steps.map((s, i) => (
                    <li key={i} className="flex gap-3 text-[14px] leading-relaxed">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full border border-accent text-[12px] font-bold text-accent">{i + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          </div>
        </div>

        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {n.features.map((f, i) => {
            const Icon = icons[f.icon as keyof typeof icons]
            return (
              <Reveal as="li" key={f.title} delay={(i % 4) * 0.08} className="rounded-2xl border border-rule bg-card p-6">
                <span className="mb-4 grid size-10 place-items-center rounded-xl border border-rule">
                  <Icon size={19} strokeWidth={2} />
                </span>
                <h3 className="mb-1.5 text-[17px] font-bold">{f.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{f.text}</p>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
