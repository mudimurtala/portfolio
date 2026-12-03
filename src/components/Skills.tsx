import { Blocks, BrainCircuit, Cloud, LayoutTemplate, Server, Trophy } from 'lucide-react'
import { recognition, skills } from '../data/content'
import { Reveal, SectionLabel } from './ui'

const groupStyle: Record<string, { icon: typeof Cloud; blurb: string; wide?: boolean }> = {
  'AI and ML': {
    icon: BrainCircuit,
    blurb: 'Speech models and LLMs that turn how Nigerians talk into clean, structured data.',
    wide: true,
  },
  Frontend: { icon: LayoutTemplate, blurb: 'Fast, mobile first interfaces tested at 360px.' },
  Backend: { icon: Server, blurb: 'APIs, webhooks and data that stays safe.' },
  'Cloud and DevOps': { icon: Cloud, blurb: 'Shipping to production and keeping it running.' },
  Web3: { icon: Blocks, blurb: 'Records on chain that nobody can quietly change.' },
}

export default function Skills() {
  const ticker = skills.flatMap((s) => s.items)
  return (
    <section id="skills" className="border-t border-line bg-paper-2 pb-20 md:pb-28">
      <div className="overflow-hidden border-b border-line bg-paper py-4" aria-hidden>
        <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-2xl font-semibold tracking-tight text-ink/80">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-8">
              {t}
              <span className="text-red">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-5 sm:px-8 md:mt-24">
        <Reveal>
          <SectionLabel index="04">Skills</SectionLabel>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              My <span className="font-serif font-normal italic text-red-ink">toolbox</span>.
            </h2>
            <p className="max-w-md text-muted">The tools I reach for, grouped by the kind of problem they solve.</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {skills.map((g, i) => {
            const st = groupStyle[g.group]
            const Icon = st?.icon ?? Blocks
            return (
              <Reveal key={g.group} delay={i * 70} className={st?.wide ? 'md:col-span-2' : ''}>
                <article
                  className={`group flex h-full flex-col rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.4)] sm:p-7 ${
                    st?.wide ? 'border-transparent bg-ink text-paper' : 'border-line bg-paper hover:border-red/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${
                        st?.wide ? 'bg-red text-white' : 'bg-red/10 text-red-ink'
                      }`}
                    >
                      <Icon size={22} />
                    </span>
                    <span className={`text-xs font-semibold ${st?.wide ? 'text-paper/60' : 'text-muted'}`}>
                      {g.items.length} tools
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight sm:text-2xl">{g.group}</h3>
                  <p className={`mt-1 text-sm ${st?.wide ? 'text-paper/65' : 'text-muted'}`}>{st?.blurb}</p>
                  <ul className={`mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 ${st?.wide ? 'sm:grid-cols-3' : ''}`}>
                    {g.items.map((it) => (
                      <li key={it} className="flex items-center gap-2 text-sm font-medium">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  {st?.wide && (
                    <div className="mt-auto pt-6">
                      <p className="border-t border-paper/10 pt-5 text-sm text-paper/60">
                        Powering ShopPilot's voice notes and SpareIQ's Pidgin search.
                      </p>
                    </div>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <Reveal className="md:sticky md:top-28 md:self-start">
            <SectionLabel index="05">Recognition</SectionLabel>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              Programmes and <span className="font-serif font-normal italic text-red-ink">wins</span>.
            </h2>
            <p className="mt-5 max-w-sm text-muted">
              Grants, fellowships and programmes that backed my work and pushed me to grow.
            </p>
          </Reveal>
          <ul className="divide-y divide-line border-y border-line">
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
