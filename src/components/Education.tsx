import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { BookOpen, GraduationCap, Languages } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { Reveal, SectionHead, TiltCard } from './ui'

function IconBox({ children }: { children: ReactNode }) {
  return <span className="grid size-10 place-items-center rounded-xl border border-rule">{children}</span>
}

export function Education() {
  const { t } = useLang()
  const e = t.education
  return (
    <section id="education" className="band relative bg-bg2">
      <div className="wrap">
        <SectionHead label={e.label} title={e.title} />
        <div className="grid items-start gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="rounded-2xl border border-rule bg-card p-6 sm:p-8">
              <div className="mb-8">
                <IconBox>
                  <GraduationCap size={19} strokeWidth={2} />
                </IconBox>
              </div>
              <ol className="relative space-y-10">
                <motion.span
                  aria-hidden
                  className="absolute bottom-3 left-[6px] top-3 w-[2px] origin-top bg-rule"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                  transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
                />
                {e.items.map((it, i) => (
                  <motion.li
                    key={it.name}
                    className="relative flex gap-5"
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                    transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                  >
                    <span className={`relative z-10 mt-[5px] size-[14px] shrink-0 border-2 border-accent ${i === 0 ? 'bg-accent' : 'bg-bg'}`} />
                    <div>
                      {it.period && <p className="mb-1 text-[14px] font-semibold text-accent">{it.period}</p>}
                      <h3 className="text-[clamp(20px,2.4vw,24px)] font-extrabold leading-tight">{it.name}</h3>
                      <p className="mt-1 text-[16px] text-muted">{it.org}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </article>
          </Reveal>

          <div className="grid gap-5 lg:col-span-5">
            <Reveal delay={0.1}>
              <TiltCard className="rounded-2xl border border-rule bg-card p-6 sm:p-8">
                <h3 className="mb-5 flex items-center gap-3 text-[18px] font-bold">
                  <IconBox>
                    <BookOpen size={18} strokeWidth={2} />
                  </IconBox>
                  {e.learnTitle}
                </h3>
                <ul className="space-y-3">
                  {e.learn.map((l) => (
                    <li key={l} className="flex gap-3 text-[16px] leading-relaxed text-muted">
                      <span aria-hidden className="mt-[12px] h-px w-3 shrink-0 bg-ink/40" />
                      {l}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
            <Reveal delay={0.18}>
              <TiltCard className="rounded-2xl border border-rule bg-card p-6 sm:p-8">
                <h3 className="mb-5 flex items-center gap-3 text-[18px] font-bold">
                  <IconBox>
                    <Languages size={18} strokeWidth={2} />
                  </IconBox>
                  {e.langTitle}
                </h3>
                <ul className="space-y-4">
                  {e.langs.map((l) => (
                    <li key={l.code} className="flex items-start gap-4">
                      <span className="grid h-8 w-11 shrink-0 place-items-center rounded-lg bg-ink text-[12px] font-extrabold text-bg">{l.code}</span>
                      <div>
                        <p className="font-bold">{l.name}</p>
                        <p className="text-[15px] text-muted">{l.level}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
