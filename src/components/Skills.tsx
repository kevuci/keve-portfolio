import { motion } from 'motion/react'
import { useLang } from '../lib/i18n'
import { Reveal, SectionHead } from './ui'

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items]
  return (
    <div className="marquee overflow-hidden py-2" aria-hidden>
      <div className={`marquee-track flex w-max ${reverse ? 'rev' : ''}`} style={{ ['--dur' as string]: `${items.length * 3.4}s` }}>
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-7 pr-7 text-[clamp(28px,4.5vw,52px)] font-extrabold tracking-[-0.03em]">
            <span className={i % 2 ? 'text-transparent [-webkit-text-stroke:1.2px_var(--ink)]' : ''}>{s}</span>
            <span className="size-2.5 rotate-45 bg-ink/25 sm:size-3" />
          </span>
        ))}
      </div>
    </div>
  )
}

function Meter({ value, label }: { value: number; label: string }) {
  return (
    <span className="flex items-center gap-2 text-[13px] font-semibold text-muted">
      {label}
      <span className="flex gap-[3px]" aria-hidden>
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-[10px] w-[5px] rounded-[1px] ${n <= value ? 'bg-accent' : 'bg-rule'}`} />
        ))}
      </span>
    </span>
  )
}

function Group({ name, lvl, level, items, delay }: { name: string; lvl: number; level: string; items: string[]; delay: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="h-full rounded-2xl border border-rule bg-card p-6">
        <header className="mb-4 flex flex-col gap-1.5">
          <h3 className="text-[18px] font-bold leading-tight">{name}</h3>
          <Meter value={lvl} label={level} />
        </header>
        <ul>
          {items.map((s, i) => (
            <motion.li
              key={s}
              className="group flex items-center gap-3 border-t border-rule py-[9px] text-[15px] font-medium"
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.45, delay: delay + 0.15 + i * 0.05 }}
            >
              <span className="size-[7px] shrink-0 border-[1.5px] border-ink/35 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent" />
              <span className="transition-transform duration-300 group-hover:translate-x-1">{s}</span>
            </motion.li>
          ))}
        </ul>
      </article>
    </Reveal>
  )
}

export function Skills() {
  const { t } = useLang()
  const s = t.skills
  const all = s.lines.flatMap((l) => l.items).filter((x) => !x.includes(' ') || x.length < 14)
  const half = Math.ceil(all.length / 2)

  return (
    <section id="skills" className="band relative overflow-clip bg-bg2">
      <div className="wrap">
        <SectionHead label={s.label} title={s.title} intro={s.intro} />
      </div>
      <div className="mb-14 border-y border-rule py-3 sm:mb-20">
        <Marquee items={all.slice(0, half)} />
        <Marquee items={all.slice(half)} reverse />
      </div>
      <div className="wrap">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {s.lines.map((l, i) => (
            <Group key={l.name} {...l} delay={i * 0.08} />
          ))}
        </div>
        <Reveal className="mt-4">
          <article className="rounded-2xl border border-rule bg-card p-6 sm:p-8">
            <header className="mb-5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-[18px] font-bold leading-tight">{s.people.name}</h3>
              <span className="text-[13px] font-semibold text-muted">{s.people.level}</span>
            </header>
            <ul className="flex flex-wrap gap-2">
              {s.people.items.map((p, i) => (
                <motion.li
                  key={p}
                  className="rounded-full border border-rule px-4 py-2 text-[15px] font-medium transition-colors duration-300 hover:border-ink"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ duration: 0.45, delay: 0.1 + i * 0.05 }}
                >
                  {p}
                </motion.li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
