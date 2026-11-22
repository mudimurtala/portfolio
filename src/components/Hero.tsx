import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import Constellation from './Constellation'
import { heroStats, profile } from '../data/content'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28">
      <div className="absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]">
        <Constellation />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-14 sm:px-8 md:grid-cols-[1.25fr_0.75fr] md:items-center md:gap-14 md:pb-24 md:pt-8">
        <div className="order-2 md:order-1">
          <p className="reveal is-visible mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur">
            <span className="pulse-dot h-2 w-2 rounded-full bg-green" />
            Open to remote roles and collaborations
          </p>

          <h1 className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
            I build technology <span className="font-serif text-[1.08em] font-normal italic tracking-normal text-red-ink">everyday</span>{' '}
            Nigerians can actually use.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I'm <strong className="font-semibold text-ink">{profile.name}</strong>, a full stack developer and the founder of
            ShopPilot. I studied microbiology, taught science, kept records in a spare parts shop, then taught myself to code.
            Now I build AI products that speak the way Nigerians speak.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-red px-7 py-4 text-base font-semibold text-white shadow-[0_10px_30px_-10px_var(--red)] transition-transform hover:-translate-y-0.5"
            >
              See my work
              <ArrowDown size={18} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-paper/70 px-7 py-4 text-base font-semibold backdrop-blur transition-colors hover:border-ink/40"
            >
              Let's talk
              <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative mx-auto w-[62%] max-w-[340px] md:w-full">
            <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2rem] bg-ink/5 dark:bg-white/5" />
            <picture>
              <source type="image/webp" srcSet="/images/mudi-480.webp 480w, /images/mudi-800.webp 800w" sizes="(min-width: 768px) 340px, 62vw" />
              <img
                src="/images/mudi-800.jpg"
                alt="Portrait of Muritala Mudi"
                width={800}
                height={1065}
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-[1.75rem] object-cover object-top shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]"
              />
            </picture>
            <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper px-4 py-2 text-xs font-semibold shadow-lg">
              <MapPin size={14} className="text-red-ink" />
              {profile.location}
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-y border-line bg-paper/70 backdrop-blur">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 px-5 sm:px-8 md:grid-cols-4">
          {heroStats.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 ${i % 2 === 1 ? 'pl-5 border-l border-line' : 'pr-5'} ${i > 1 ? 'border-t border-line md:border-t-0' : ''} md:border-l md:border-line md:px-6 md:first:border-l-0 md:first:pl-0`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{s.value}</dd>
              <dd className="mt-1 text-sm leading-snug text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
