import { CodeXml, Headset, Target, Users } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { Reveal, SectionHead, TiltCard } from './ui'

const icons = { headset: Headset, target: Target, users: Users, code: CodeXml }

export function About() {
  const { t } = useLang()
  const a = t.about
  return (
    <section id="about" className="band relative">
      <div className="wrap">
        <SectionHead label={a.label} title={a.title} />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-6">
            {a.paras.map((p, i) => (
              <Reveal
                key={p}
                delay={i * 0.08}
                as="p"
                className={i === 0 ? 'text-[19px] font-medium leading-relaxed sm:text-[21px]' : 'text-[17px] leading-relaxed text-muted'}
              >
                {p}
              </Reveal>
            ))}
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {a.traits.map((tr, i) => {
              const Icon = icons[tr.icon]
              return (
                <Reveal as="li" key={tr.title} delay={0.1 + i * 0.08}>
                  <TiltCard className="group rounded-2xl border border-rule bg-card p-6 transition-colors duration-300 hover:border-ink/40">
                    <div className="flex gap-4 sm:block">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-rule text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-bg sm:mb-5">
                        <Icon size={19} strokeWidth={2} />
                      </span>
                      <div>
                        <h3 className="mb-2 text-[18px] font-bold">{tr.title}</h3>
                        <p className="text-[15px] leading-relaxed text-muted">{tr.text}</p>
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
