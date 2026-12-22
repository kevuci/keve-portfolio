import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChartLine, Clapperboard, Download, FileText, Flag, Gamepad2, Joystick, Newspaper, Play, RefreshCw, Search, ShieldCheck, Swords } from 'lucide-react'
import { useLang } from '../lib/i18n'
import latest from '../lib/nashorRelease'
import { Reveal, SectionHead } from './ui'

/** The newest release. tools/release.sh in the Nashor.gg project writes nashorRelease.ts and public/nashor/update.json,
 * which installed apps check for updates. New users download the installer (the DMG); installed apps update from the zip.
 * The file is always taken from this site, so a preview deployment downloads its own copy. */
const base = './nashor/'
const release = { ...latest, href: base + latest.dmg.split('/').pop(), size: latest.dmgSize }

const featureIcons = { swords: Swords, gamepad: Gamepad2, recap: Flag, chart: ChartLine, search: Search, news: Newspaper, clip: Clapperboard, game: Joystick }
type Shot = 'profile' | 'draft' | 'match' | 'recap' | 'highlights' | 'champion' | 'tiers' | 'patch' | 'game'

/** The demo video, in the language of the page. Nothing but the poster loads until it is played. */
function Demo() {
  const { t, lang } = useLang()
  const v = t.nashor.video
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  return (
    <figure className="overflow-hidden rounded-2xl border border-rule bg-card">
      <div className="relative aspect-video bg-[#181b22]">
        <video
          ref={video}
          src={`${base}video/${lang}.mp4`}
          poster={`${base}video/${lang}.jpg`}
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

export function Nashor() {
  const { t, lang } = useLang()
  const n = t.nashor
  const [shot, setShot] = useState<Shot>('profile')
  const [agreed, setAgreed] = useState(false)
  const mb = (release.size / 1e6).toLocaleString(lang === 'hu' ? 'hu-HU' : 'en-US', { maximumFractionDigits: 1 })

  return (
    <section id="nashor" className="band relative bg-bg2">
      <div className="wrap">
        <SectionHead label={n.label} title={n.title} intro={n.intro} />

        <Reveal className="mb-5">
          <Demo key={lang} />
        </Reveal>

        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* the app itself, in a window frame; tabs switch between its screens */}
          <Reveal className="lg:col-span-8">
            <figure className="overflow-hidden rounded-2xl border border-rule bg-card">
              <div role="tablist" aria-label={n.label} className="flex flex-wrap gap-1 border-b border-rule p-2">
                {n.tabs.map((tab) => {
                  const on = tab.id === shot
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={on}
                      aria-controls="nashor-shot"
                      onClick={() => setShot(tab.id as Shot)}
                      className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${on ? 'bg-ink text-bg' : 'text-muted hover:text-ink'}`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
              <div id="nashor-shot" role="tabpanel" className="relative aspect-[1200/756] overflow-hidden bg-[#181b22] [container-type:inline-size]">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={`${lang}-${shot}`}
                    src={`${base}shots/${lang}-${shot}.jpg`}
                    alt={n.shots[shot]}
                    width={1600}
                    height={1008}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  />
                </AnimatePresence>
                {/* the window buttons sit in the gap the app leaves for them, and scale with the screenshot */}
                <span aria-hidden className="absolute left-[1.6cqw] top-[3.44%] flex -translate-y-1/2 gap-[0.65cqw]">
                  {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                    <span key={c} className="size-[1.05cqw] rounded-full" style={{ background: c }} />
                  ))}
                </span>
              </div>
              <figcaption className="px-5 py-3 text-[13px] text-muted">{n.shotNote}</figcaption>
            </figure>
          </Reveal>

          <div className="grid gap-5 lg:col-span-4">
            <Reveal delay={0.1}>
              <article className="rounded-2xl border border-rule bg-card p-6 sm:p-7">
                <div className="mb-6 flex items-center gap-4">
                  <img src={`${base}icon.png`} alt="" width={64} height={64} className="size-16 rounded-[14px]" />
                  <div>
                    <h3 className="text-[22px] font-extrabold leading-tight tracking-[-0.01em]">Nashor.gg</h3>
                    <p className="text-[14px] text-muted">
                      {n.version} {release.version}
                    </p>
                  </div>
                </div>
                {/* the download only starts once the terms are accepted; the installer asks again when it opens */}
                <label className="mb-4 flex cursor-pointer items-start gap-3 text-[14px] leading-snug">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-px size-[18px] shrink-0 cursor-pointer accent-accent"
                  />
                  <span>
                    {n.agree[0]}
                    <a href={`${base}terms.txt`} target="_blank" rel="noopener" className="font-semibold underline decoration-rule underline-offset-4 hover:decoration-accent">
                      {n.agree[1]}
                    </a>
                    {n.agree[2]}
                  </span>
                </label>
                <a
                  href={agreed ? release.href : undefined}
                  download={agreed || undefined}
                  role="link"
                  aria-disabled={!agreed}
                  className={`inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-accent px-7 text-[16px] font-bold text-white transition ${
                    agreed ? 'hover:scale-[1.02] active:scale-[0.98]' : 'cursor-not-allowed opacity-40'
                  }`}
                >
                  <Download size={19} strokeWidth={2.4} />
                  {n.download}
                </a>
                <p className="mt-3 text-center text-[13px] text-muted" aria-live="polite">
                  {agreed ? `${n.needs}, ${mb} MB` : n.agreeFirst}
                </p>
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
                    <FileText size={17} className="mt-[3px] shrink-0 text-accent" />
                    <span>
                      {n.free}.{' '}
                      <a href={`${base}terms.txt`} target="_blank" rel="noopener" className="font-semibold underline decoration-rule underline-offset-4 hover:decoration-accent">
                        {n.terms}
                      </a>
                    </span>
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
            const Icon = featureIcons[f.icon as keyof typeof featureIcons]
            return (
              <Reveal as="li" key={f.title} delay={i * 0.08} className="rounded-2xl border border-rule bg-card p-6">
                <span className="mb-4 grid size-10 place-items-center rounded-xl border border-rule">
                  <Icon size={19} strokeWidth={2} />
                </span>
                <h3 className="mb-1.5 text-[17px] font-bold">{f.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{f.text}</p>
              </Reveal>
            )
          })}
        </ul>

        <p className="mt-10 max-w-3xl text-[12px] leading-relaxed text-muted">{n.disclaimer}</p>
      </div>
    </section>
  )
}
