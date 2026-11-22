import { FlaskConical, GraduationCap, Code2, Rocket } from 'lucide-react'
import { timeline, type TimelineItem } from '../data/content'
import { Reveal, SectionLabel } from './ui'

const icons: Record<TimelineItem['tag'], typeof FlaskConical> = {
  science: FlaskConical,
  people: GraduationCap,
  code: Code2,
  founder: Rocket,
}

export default function Story() {
  return (
    <section id="story" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div className="md:sticky md:top-28 md:self-start">
          <Reveal>
            <SectionLabel index="01">My story</SectionLabel>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              Not the usual path <span className="font-serif font-normal italic text-red-ink">into</span> tech.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              After my microbiology degree I could not find a job, so I taught myself to build software. Every stop on the
              way, the lab, the classroom, the clinic data, the shop counter, shows up in what I build today.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              I care less about the technology itself and more about how people use it. If a market woman in Ilorin can't
              use it on her phone, I haven't finished building it.
            </p>
          </Reveal>
        </div>

        <ol className="relative">
          <span aria-hidden className="absolute bottom-3 left-[19px] top-3 w-px bg-line" />
          {timeline.map((item, i) => {
            const Icon = icons[item.tag]
            const founder = item.tag === 'founder'
            return (
              <Reveal as="li" key={item.title} delay={i * 40} className="relative pb-10 pl-14 last:pb-0">
                <span
                  className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border ${
                    founder ? 'border-red bg-red text-white' : 'border-line bg-paper text-ink'
                  }`}
                >
                  <Icon size={17} />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{item.period}</p>
                <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight sm:text-2xl">{item.title}</h3>
                <p className={`text-sm font-medium ${founder ? 'text-red-ink' : 'text-ink/70'}`}>{item.place}</p>
                <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
