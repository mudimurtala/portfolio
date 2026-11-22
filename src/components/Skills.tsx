import { Trophy } from 'lucide-react'
import { recognition, skills } from '../data/content'
import { Reveal, SectionLabel } from './ui'

export default function Skills() {
  const ticker = skills.flatMap((s) => s.items)
  return (
    <section id="skills" className="border-t border-line bg-paper-2 py-20 md:py-28">
      <div className="overflow-hidden border-y border-line bg-paper py-4" aria-hidden>
        <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-2xl font-semibold tracking-tight text-ink/80">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-8">
              {t}
              <span className="text-red">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-14 px-5 sm:px-8 md:grid-cols-2 md:gap-16">
        <div>
          <Reveal>
            <SectionLabel index="04">Skills</SectionLabel>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              My <span className="font-serif font-normal italic text-red-ink">toolbox</span>.
            </h2>
          </Reveal>
          <div className="mt-10 space-y-7">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 60}>
                <h3 className="text-sm font-semibold">{g.group}</h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <span key={it} className="rounded-lg border border-line bg-paper px-2.5 py-1 text-sm text-muted">
                      {it}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <SectionLabel index="05">Recognition</SectionLabel>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              Programmes and <span className="font-serif font-normal italic text-red-ink">wins</span>.
            </h2>
          </Reveal>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {recognition.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 40} className="flex items-start gap-4 py-4">
                <Trophy size={18} className="mt-1 shrink-0 text-red-ink" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-snug">{r.title}</p>
                  <p className="text-sm text-muted">{r.detail}</p>
                </div>
                <span className="shrink-0 pt-0.5 text-xs font-semibold text-muted">{r.year}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
