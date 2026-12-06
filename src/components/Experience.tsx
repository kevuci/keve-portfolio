import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Award, MapPin } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { Reveal, SectionHead } from './ui'

export function Experience() {
  const { t } = useLang()
  const e = t.experience
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="band relative bg-bg2">
      <div className="wrap">
        <SectionHead label={e.label} title={e.title} />
        <ol ref={ref} className="relative">
          {/* thin rule + accent fill that follows the scroll */}
          <span aria-hidden className="absolute bottom-2 left-[8px] top-2 w-[2px] bg-rule lg:left-[calc(220px+8px)]" />
          <motion.span
            aria-hidden
            className="absolute bottom-2 left-[8px] top-2 w-[2px] origin-top bg-accent lg:left-[calc(220px+8px)]"
            style={{ scaleY: fill }}
          />
          {e.items.map((it) => (
            <li key={it.org} className="relative grid gap-3 pb-14 pl-10 last:pb-0 sm:pl-14 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-0 lg:pl-0">
              <Reveal y={16} className="lg:pr-10 lg:text-right">
                <p className="text-[15px] font-semibold text-accent">{it.period}</p>
                {it.place && (
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[14px] text-muted lg:justify-end">
                    <MapPin size={14} /> {it.place}
                  </p>
                )}
              </Reveal>
              <motion.span
                aria-hidden
                className="absolute left-[2px] top-[3px] size-[14px] border-2 border-accent bg-bg lg:left-[222px]"
                initial={{ scale: 0, rotate: 45 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                transition={{ type: 'spring', stiffness: 380, damping: 16 }}
              />
              <Reveal delay={0.08} className="lg:pl-16">
                <article className="rounded-2xl border border-rule bg-card p-5 transition-shadow duration-500 hover:shadow-[0_24px_60px_-34px_rgba(0,0,0,.35)] sm:p-8">
                  <h3 className="text-[clamp(21px,2.5vw,26px)] font-extrabold leading-tight tracking-[-0.01em]">{it.role}</h3>
                  <p className="mt-1 text-[16px] font-semibold text-muted">{it.org}</p>
                  <ul className="mt-5 space-y-3">
                    {it.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-[16px] leading-relaxed text-muted">
                        <span aria-hidden className="mt-[12px] h-px w-3 shrink-0 bg-ink/40" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  {it.note && (
                    <p className="mt-6 flex items-start gap-3 rounded-xl border border-rule p-4 text-[15px] font-semibold">
                      <Award size={20} className="mt-0.5 shrink-0 text-accent" />
                      {it.note}
                    </p>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
