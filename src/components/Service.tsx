import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ClipboardList, Download, FileText, GraduationCap, Headset, ShieldCheck, TrendingUp, Wrench } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { contact } from '../lib/content'
import { Counter, Reveal, SectionHead, Selection, TiltCard } from './ui'

const icons = { headset: Headset, sales: TrendingUp, shield: ShieldCheck, wrench: Wrench, mentor: GraduationCap, crm: ClipboardList }

/** KPI tags; a selection frame steps from one to the next while the strip is on screen. */
function KpiStrip({ items }: { items: string[] }) {
  const ref = useRef<HTMLUListElement>(null)
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' })
  const reduced = useReducedMotion()
  const [on, setOn] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const id = setInterval(() => setOn((i) => (i + 1) % items.length), 1900)
    return () => clearInterval(id)
  }, [inView, reduced, items.length])

  return (
    <ul ref={ref} className="flex flex-wrap gap-3">
      {items.map((k, i) => (
        <li key={k} className="relative">
          {i === on && (
            <motion.span layoutId="kpi-selection" className="absolute -inset-[3px]" transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
              <Selection instant handleSize={7} fill="var(--card)" />
            </motion.span>
          )}
          <span
            className={`relative inline-flex h-11 items-center rounded-lg border px-4 text-[15px] font-extrabold tracking-[0.03em] transition-colors duration-300 ${
              i === on ? 'border-transparent text-accent' : 'border-rule'
            }`}
          >
            {k}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function Service() {
  const { t } = useLang()
  const s = t.service

  return (
    <section id="service" className="band relative bg-bg2">
      <div className="wrap">
        <SectionHead label={s.label} title={s.title} intro={s.intro} />

        {/* key numbers */}
        <Reveal>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule bg-rule lg:grid-cols-4">
            {s.stats.map((st) => (
              <div key={st.label} className="flex flex-col-reverse justify-end gap-2 bg-card p-5 sm:p-7">
                <dt className="text-[14px] leading-snug text-muted sm:text-[15px]">{st.label}</dt>
                <dd className="flex items-baseline gap-2 text-[clamp(34px,5vw,56px)] font-extrabold leading-none tracking-[-0.03em]">
                  <Counter to={st.n} prefix={st.prefix} suffix={st.suffix} />
                  {st.unit && <span className="text-[clamp(15px,1.6vw,20px)] font-bold tracking-normal text-muted">{st.unit}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* what the job actually is */}
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.areas.map((a, i) => {
            const Icon = icons[a.icon]
            return (
              <Reveal as="li" key={a.title} delay={(i % 3) * 0.08}>
                <TiltCard className="group rounded-2xl border border-rule bg-card p-6 transition-colors duration-300 hover:border-ink/40 sm:p-7">
                  <div className="mb-3 flex items-center gap-4 sm:mb-0 sm:block">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-rule transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:mb-5">
                      <Icon size={19} strokeWidth={2} />
                    </span>
                    <h3 className="text-[19px] font-bold leading-tight sm:mb-2">{a.title}</h3>
                  </div>
                  <p className="text-[15.5px] leading-relaxed text-muted">{a.text}</p>
                </TiltCard>
              </Reveal>
            )
          })}
        </ul>

        {/* KPIs */}
        <Reveal className="mt-5">
          <div className="grid gap-7 rounded-2xl border border-rule bg-card p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12">
            <div>
              <h3 className="text-[22px] font-extrabold leading-tight">{s.kpiTitle}</h3>
              <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-muted">{s.kpiText}</p>
            </div>
            <KpiStrip items={s.kpis} />
          </div>
        </Reveal>

        {/* the CV, one click away */}
        <Reveal className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-[17px] font-semibold">{s.cvText}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={contact.cv}
              target="_blank"
              rel="noopener"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-ink px-6 text-[15px] font-bold text-bg"
            >
              <FileText size={17} strokeWidth={2.2} />
              {t.contact.cvOpen}
            </a>
            <a
              href={contact.cv}
              download={contact.cvFile}
              className="group inline-flex h-12 items-center gap-2.5 rounded-full border-2 border-rule px-6 text-[15px] font-bold transition-colors hover:border-ink"
            >
              <Download size={17} strokeWidth={2.4} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              {t.contact.cvDownload}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
