import { useMemo, useState } from 'react'
import { ArrowLeft, Download, Search } from 'lucide-react'
import { useLang } from '../lib/i18n'
import latest from '../lib/bootlerRelease'
import { LangToggle } from '../components/Nav'
import { ThemeToggle } from '../components/Controls'
import { groups, shortcuts, type Pair } from './lessons'
import { hu as newsHu } from './news'

const text = {
  en: {
    back: 'Back to the site', title: 'The Bootler guide', intro: 'Everything Bootler does, and how to use it. The names of buttons and pages are the ones you see in the app.',
    search: 'Search the guide', none: 'Nothing like that. Try a simpler word.', contents: 'Contents', install: 'Installing', keys: 'Shortcuts', keysNote: 'On a Windows keyboard ⌘ is the Windows key and ⌥ is Alt. Settings › Shortcuts can show them that way.',
    news: 'What’s new', download: 'Download', trouble: 'If something doesn’t work',
  },
  hu: {
    back: 'Vissza az oldalra', title: 'Bootler útmutató', intro: 'Minden, amit a Bootler tud, és hogyan használd. A gombok és oldalak neve az, amit az appban látsz, mert az angol nyelvű.',
    search: 'Keresés az útmutatóban', none: 'Nincs ilyen. Próbálj egyszerűbb szót.', contents: 'Tartalom', install: 'Telepítés', keys: 'Gyorsgombok', keysNote: 'Windowsos billentyűzeten a ⌘ a Windows gomb, a ⌥ az Alt. A Settings › Shortcuts oldal így is ki tudja írni őket.',
    news: 'Újdonságok', download: 'Letöltés', trouble: 'Ha valami nem működik',
  },
}
const help: { t: Pair; x: Pair }[] = [
  { t: ['The menu bar or the window features do nothing', 'A menüsor vagy az ablakos funkciók nem csinálnak semmit'], x: ['Open System Settings › Privacy & Security and check that Bootler is on under both Accessibility and Screen Recording. Then quit Bootler and open it again.', 'Nyisd meg a Rendszerbeállítások › Adatvédelem és biztonság részt, és nézd meg, hogy a Bootler be van-e kapcsolva a Kisegítő lehetőségeknél és a Képernyőfelvételnél is. Aztán lépj ki a Bootlerből, és nyisd meg újra.'] },
  { t: ['⌘ Space opens Spotlight', 'A ⌘ Space a Spotlightot nyitja'], x: ['Turn off “Show Spotlight search” in System Settings › Keyboard › Keyboard Shortcuts, or use ⌥ Space.', 'Kapcsold ki a Spotlight keresés gyorsgombját a Rendszerbeállítások › Billentyűzet › Billentyűparancsok alatt, vagy használd a ⌥ Space-t.'] },
  { t: ['The AI doesn’t answer', 'Az AI nem válaszol'], x: ['Check your key in Settings › Helpers, and that your account with Claude or OpenAI has credit.', 'Ellenőrizd a kulcsodat a Settings › Helpers oldalon, és hogy van-e egyenleg a Claude- vagy OpenAI-fiókodon.'] },
  { t: ['An update won’t install', 'Nem települ egy frissítés'], x: ['Bootler has to be in the Applications folder. If it still fails, download the newest version here and replace the old one. Your settings stay.', 'A Bootlernek az Alkalmazások mappában kell lennie. Ha így sem megy, töltsd le innen a legújabbat, és cseréld le vele a régit. A beállításaid megmaradnak.'] },
  { t: ['Removing Bootler', 'A Bootler eltávolítása'], x: ['Right-click its arrow in the menu bar, choose Quit, then drag the app to the Trash.', 'Kattints jobb gombbal a nyilára a menüsorban, válaszd a Quit pontot, aztán húzd az appot a Kukába.'] },
]
const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

function Key({ k }: { k: string }) {
  return <kbd className="inline-block min-w-7 whitespace-nowrap rounded-md border border-rule bg-bg2 px-1.5 py-0.5 text-center font-sans text-[13px] font-semibold">{k}</kbd>
}

export function Guide() {
  const { lang, t } = useLang()
  const s = text[lang]
  const [q, setQ] = useState('')
  const at = (p: Pair) => p[lang === 'hu' ? 1 : 0]

  const words = fold(q).split(/\s+/).filter(Boolean)
  const fits = (x: string) => words.every((w) => fold(x).includes(w))
  const shown = useMemo(
    () => groups.map((g) => ({ ...g, items: g.items.filter((i) => fits(`${at(g.t)} ${at(i.t)} ${at(i.x)} ${i.k ?? ''}`)) })).filter((g) => g.items.length),
    [q, lang],
  )
  const toc: [string, string][] = [['install', s.install], ...groups.map((g): [string, string] => [g.id, at(g.t)]), ['keys', s.keys], ['help', s.trouble], ['news', s.news]]
  const h2 = 'mb-5 text-[clamp(24px,3vw,34px)] font-extrabold leading-tight tracking-[-0.02em]'

  return (
    <div className="[-webkit-user-select:text] [user-select:text]">
      <header className="sticky top-0 z-20 border-b border-rule bg-bg/90 backdrop-blur">
        <div className="wrap flex h-16 items-center gap-3">
          <a href="../#bootler" className="flex items-center gap-2 text-[14px] font-bold hover:text-accent" aria-label={s.back}>
            <ArrowLeft size={18} strokeWidth={2.4} />
            <img src="./icon.png" alt="" width={30} height={30} />
            <span className="hidden sm:inline">Bootler</span>
          </a>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <LangToggle id="guide" />
            <ThemeToggle />
            <a href={`./${latest.dmg}`} download aria-label={s.download} className="flex h-9 items-center gap-2 rounded-full bg-accent px-3.5 text-[13px] font-bold text-white sm:h-10 sm:px-4">
              <Download size={16} strokeWidth={2.4} />
              <span className="hidden sm:inline">{s.download} {latest.version}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="wrap pb-28 pt-12 sm:pt-16">
        <h1 className="max-w-3xl text-[clamp(36px,6vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em]">{s.title}</h1>
        <p className="mt-4 max-w-2xl text-[17px] text-muted">{s.intro}</p>
        <label className="mt-8 flex h-13 max-w-xl items-center gap-3 rounded-full border border-rule bg-card px-5 focus-within:border-accent">
          <Search size={18} className="shrink-0 text-muted" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={s.search} aria-label={s.search} className="h-12 w-full bg-transparent text-[16px] outline-none" />
        </label>

        <div className="mt-12 grid gap-12 lg:grid-cols-[210px_minmax(0,1fr)]">
          <nav aria-label={s.contents} className="hidden lg:block">
            <ul className="sticky top-24 space-y-0.5 text-[14px]">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={() => setQ('')} className="block rounded-lg px-3 py-1.5 font-semibold text-muted hover:bg-bg2 hover:text-ink">{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-16">
            {!words.length && (
              <section id="install" className="scroll-mt-24">
                <h2 className={h2}>{s.install}</h2>
                <ol className="space-y-3">
                  {t.bootler.steps.map((x, i) => (
                    <li key={i} className="flex gap-4 text-[16px]">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full border border-accent text-[13px] font-bold text-accent">{i + 1}</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-[14px] text-muted">{t.bootler.needs}</p>
              </section>
            )}

            {shown.map((g) => (
              <section key={g.id} id={g.id} className="scroll-mt-24">
                <h2 className={h2}>{at(g.t)}</h2>
                {g.intro && !words.length && <p className="-mt-2 mb-5 max-w-2xl text-[15px] text-muted">{at(g.intro)}</p>}
                <dl className="divide-y divide-rule border-y border-rule">
                  {g.items.map((i) => (
                    <div key={i.t[0]} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[230px_minmax(0,1fr)]">
                      <dt className="flex flex-wrap items-center gap-x-2.5 gap-y-1 self-start text-[16px] font-bold">
                        {at(i.t)}
                        {i.k && <Key k={i.k} />}
                      </dt>
                      <dd className="text-[16px] leading-relaxed text-muted">{at(i.x)}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
            {!!words.length && !shown.length && <p className="text-[16px] text-muted">{s.none}</p>}

            {!words.length && (
              <>
                <section id="keys" className="scroll-mt-24">
                  <h2 className={h2}>{s.keys}</h2>
                  <p className="-mt-2 mb-6 max-w-2xl text-[15px] text-muted">{s.keysNote}</p>
                  <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
                    {shortcuts.map((g) => (
                      <div key={g.t[0]}>
                        <h3 className="mb-2 text-[17px] font-bold">{at(g.t)}</h3>
                        <ul className="divide-y divide-rule border-y border-rule">
                          {g.list.map((c) => (
                            <li key={c.t[0]} className="flex items-center justify-between gap-4 py-2.5 text-[15px]">
                              <span>{at(c.t)}</span>
                              <span className="flex shrink-0 gap-1">{c.k.map((k) => <Key key={k} k={k} />)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section id="help" className="scroll-mt-24">
                  <h2 className={h2}>{s.trouble}</h2>
                  <dl className="divide-y divide-rule border-y border-rule">
                    {help.map((h) => (
                      <div key={h.t[0]} className="py-4">
                        <dt className="text-[16px] font-bold">{at(h.t)}</dt>
                        <dd className="mt-1 max-w-3xl text-[16px] leading-relaxed text-muted">{at(h.x)}</dd>
                      </div>
                    ))}
                  </dl>
                </section>

                <section id="news" className="scroll-mt-24">
                  <h2 className={h2}>{s.news}</h2>
                  <div className="space-y-8">
                    {latest.news.map((e) => {
                      const n = lang === 'hu' ? (newsHu[e.version] ?? e) : e
                      return (
                        <article key={e.version}>
                          <h3 className="text-[18px] font-bold">{e.version}: {n.title}</h3>
                          <p className="mb-3 text-[14px] text-muted">
                            {new Date(e.date + 'T12:00:00').toLocaleDateString(lang === 'hu' ? 'hu-HU' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                          </p>
                          <ul className="list-disc space-y-1.5 pl-5 text-[16px] marker:text-accent">{n.items.map((x) => <li key={x}>{x}</li>)}</ul>
                        </article>
                      )
                    })}
                  </div>
                </section>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
