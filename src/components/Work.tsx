import { ArrowUpRight, Award } from 'lucide-react'
import { Github } from './BrandIcons'
import { featuredProjects, moreProjects, type Project } from '../data/content'
import { Reveal, SectionLabel } from './ui'

function Links({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap gap-2 md:flex-nowrap">
      {p.live && (
        <a
          href={p.live}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
        >
          Live site <ArrowUpRight size={15} />
        </a>
      )}
      {p.code && (
        <a
          href={p.code}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold transition-colors hover:bg-paper-2"
        >
          <Github size={15} /> Code
        </a>
      )}
    </div>
  )
}

function FeaturedCard({ p, i }: { p: Project; i: number }) {
  const tone = p.accent === 'green' ? 'bg-green' : 'bg-red'
  return (
    <Reveal delay={i * 100} as="article">
      <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-paper-2 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.4)] sm:p-8">
        <span aria-hidden className={`absolute -right-16 -top-16 h-44 w-44 rounded-full ${tone} opacity-15 blur-2xl transition-opacity group-hover:opacity-30`} />
        <div className="flex items-start justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{p.kind}</p>
          <span className="font-display text-sm font-bold text-muted">0{i + 1}</span>
        </div>
        <h3 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{p.name}</h3>
        <p className="mt-4 flex-1 leading-relaxed text-muted">{p.summary}</p>
        {p.highlight && (
          <p className="mt-5 flex items-start gap-2 text-sm font-semibold">
            <Award size={17} className={`mt-0.5 shrink-0 ${p.accent === 'green' ? 'text-green' : 'text-red-ink'}`} />
            {p.highlight}
          </p>
        )}
        <div className="mt-6 border-t border-line pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Built with</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {p.stack.map((s) => (
              <li
                key={s}
                className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-2 text-[0.8rem] font-medium"
              >
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${p.accent === 'green' ? 'bg-green' : 'bg-red'}`} />
                <span className="leading-tight">{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-7">
          <Links p={p} />
        </div>
      </div>
    </Reveal>
  )
}

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <Reveal>
        <SectionLabel index="03">Selected work</SectionLabel>
        <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
          Real problems, <span className="font-serif font-normal italic text-red-ink">real</span> users, shipped.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {featuredProjects.map((p, i) => (
          <FeaturedCard key={p.name} p={p} i={i} />
        ))}
      </div>

      <Reveal>
        <h3 className="mt-16 text-sm font-semibold uppercase tracking-[0.14em] text-muted">More things I've built</h3>
      </Reveal>
      <ul className="mt-5 border-t border-line">
        {moreProjects.map((p, i) => (
          <Reveal as="li" key={p.name} delay={i * 50} className="border-b border-line">
            <div className="grid gap-3 py-6 md:grid-cols-[240px_1fr_210px] md:items-center md:gap-10">
              <div>
                <p className="font-display text-xl font-semibold tracking-tight">{p.name}</p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{p.kind}</p>
              </div>
              <p className="text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
              <div className="md:flex md:justify-start">
                {p.live || p.code ? (
                  <Links p={p} />
                ) : (
                  <span className="inline-flex rounded-full border border-dashed border-line px-4 py-2 text-sm text-muted">
                    Link on request
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
