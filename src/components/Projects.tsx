import { ShoppingCart } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { Reveal, SectionHead, TiltCard } from './ui'

function Chrome() {
  return (
    <div className="mb-3 flex items-center gap-1.5">
      <span className="size-2.5 rounded-full bg-ink/15" />
      <span className="size-2.5 rounded-full bg-ink/15" />
      <span className="size-2.5 rounded-full bg-ink/15" />
      <span className="ml-3 h-2.5 flex-1 rounded-full bg-rule" />
    </div>
  )
}

function SiteMock() {
  return (
    <>
      <Chrome />
      <div className="mb-4 flex items-center gap-2">
        <span className="size-4 rounded-full bg-ink" />
        <span className="ml-auto h-2 w-8 rounded-full bg-rule" />
        <span className="h-2 w-8 rounded-full bg-rule" />
        <span className="h-2 w-8 rounded-full bg-rule" />
      </div>
      <div className="grid grid-cols-[1.2fr_1fr] gap-3">
        <div className="space-y-2 pt-2">
          <span className="block h-3.5 w-[90%] rounded-full bg-ink/80" />
          <span className="block h-3.5 w-[65%] rounded-full bg-ink/80" />
          <span className="block h-2 w-[80%] rounded-full bg-rule" />
          <span className="block h-2 w-[70%] rounded-full bg-rule" />
          <span className="mt-3 block h-6 w-20 rounded-full bg-accent transition-all duration-500 group-hover:w-28" />
        </div>
        <div className="relative aspect-square overflow-hidden rounded-xl bg-bg2">
          <span className="absolute -bottom-6 -right-6 size-24 rounded-full bg-ink/10 transition-transform duration-700 group-hover:-translate-x-4 group-hover:-translate-y-4" />
          <span className="absolute left-3 top-3 size-8 rounded-full border-2 border-ink/40 transition-transform duration-700 group-hover:translate-x-6" />
        </div>
      </div>
    </>
  )
}

function ShopMock() {
  return (
    <>
      <Chrome />
      <div className="mb-3 flex items-center">
        <span className="h-2.5 w-14 rounded-full bg-ink/80" />
        <span className="relative ml-auto grid size-7 place-items-center rounded-full bg-ink text-bg">
          <ShoppingCart size={14} strokeWidth={2.5} />
          <span className="absolute -right-1.5 -top-1.5 grid size-4 place-items-center rounded-full bg-accent text-[9px] font-extrabold text-white transition-transform duration-300 group-hover:scale-125">
            <span className="group-hover:hidden">2</span>
            <span className="hidden group-hover:inline">3</span>
          </span>
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="space-y-1.5">
            <div
              className="aspect-[16/9] rounded-lg bg-bg2 transition-transform duration-500 group-hover:-translate-y-1"
              style={{ transitionDelay: `${i * 50}ms` }}
            />
            <span className="block h-1.5 w-[80%] rounded-full bg-rule" />
            <span className="block h-1.5 w-[40%] rounded-full bg-ink/50" />
          </div>
        ))}
      </div>
    </>
  )
}

function PortfolioMock() {
  return (
    <>
      <Chrome />
      <div className="relative mx-auto mt-5 aspect-square w-[44%]">
        <div className="h-full w-full bg-bg2" />
        <span className="absolute inset-0 border-[1.5px] border-accent transition-transform duration-700 group-hover:scale-[1.08]">
          {['-left-1 -top-1', '-right-1 -top-1', '-bottom-1 -right-1', '-bottom-1 -left-1'].map((p) => (
            <span key={p} className={`absolute size-2 border-[1.5px] border-accent bg-card ${p}`} />
          ))}
        </span>
        <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 rounded-[4px] bg-accent px-1.5 text-[9px] font-bold text-white">480 × 480</span>
        <svg width="16" height="18" viewBox="0 0 22 24" className="absolute -right-6 bottom-2 transition-transform duration-700 group-hover:-translate-x-10 group-hover:-translate-y-10" aria-hidden>
          <path d="M3 2 L3 19 L8 14.5 L11.5 21.5 L14.5 20 L11 13 L18 13 Z" fill="var(--accent)" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </>
  )
}

const mocks = { site: SiteMock, shop: ShopMock, portfolio: PortfolioMock }

export function Projects() {
  const { t } = useLang()
  const p = t.projects
  return (
    <section id="projects" className="band relative bg-bg2">
      <div className="wrap">
        <SectionHead label={p.label} title={p.title} intro={p.intro} />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {p.items.map((it, i) => {
            const Mock = mocks[it.kind]
            return (
              <Reveal as="li" key={it.name} delay={i * 0.1} className={i === 2 ? 'md:col-span-2 lg:col-span-1' : ''}>
                <TiltCard className="group flex flex-col overflow-hidden rounded-2xl border border-rule bg-card">
                  <div className="border-b border-rule bg-bg p-5">
                    <div className="h-[212px] overflow-hidden rounded-xl border border-rule bg-card p-4 shadow-[0_20px_40px_-30px_rgba(0,0,0,.35)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02]">
                      <Mock />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-rule px-3 py-1 text-[13px] font-semibold text-muted">
                      <span className="size-1.5 rounded-full bg-accent" />
                      {it.badge}
                    </span>
                    <h3 className="mb-2 text-[22px] font-extrabold leading-tight tracking-[-0.01em]">{it.name}</h3>
                    <p className="mb-6 text-[16px] leading-relaxed text-muted">{it.text}</p>
                    <ul className="mt-auto flex flex-wrap gap-2">
                      {it.tags.map((tag) => (
                        <li key={tag} className="rounded-full bg-bg2 px-3 py-1 text-[13px] font-semibold">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
