import { ArrowDown, ArrowUpRight, Award, Cloud, Code2, MapPin, Mic, Store, Trophy } from 'lucide-react'
import Constellation from './Constellation'
import { heroStats, profile } from '../data/content'
import { CountUp } from './ui'

const statIcons = { code: Code2, mic: Mic, award: Award, store: Store, cloud: Cloud, trophy: Trophy }

function Photo({ className = '', sizes }: { className?: string; sizes: string }) {
  return (
    <picture>
      <source type="image/webp" srcSet="/images/mudi-480.webp 480w, /images/mudi-800.webp 800w" sizes={sizes} />
      <img
        src="/images/mudi-800.jpg"
        alt="Portrait of Muritala Mudi"
        width={800}
        height={1065}
        fetchPriority="high"
        className={className}
      />
    </picture>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20 sm:pt-28">
      <div className="absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]">
        <Constellation />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-10 sm:px-8 md:grid-cols-[1.25fr_0.75fr] md:items-center md:gap-14 md:pb-16 md:pt-8">
        <div>
          {/* Phones: a compact photo row so the headline shows without scrolling */}
          <div className="mb-6 flex items-center gap-4 md:hidden">
            <Photo
              sizes="80px"
              className="h-20 w-20 shrink-0 rounded-2xl object-cover object-top shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)] ring-4 ring-paper"
            />
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold leading-tight">{profile.name}</p>
              <p className="mt-0.5 flex items-center gap-1 text-sm text-muted">
                <MapPin size={13} className="text-red-ink" /> {profile.location}
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-muted">
                <span className="pulse-dot h-2 w-2 rounded-full bg-green" /> Open to roles and collaborations
              </p>
            </div>
          </div>

          <p className="mb-6 hidden items-center gap-2 rounded-full border border-line bg-paper/80 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur md:inline-flex">
            <span className="pulse-dot h-2 w-2 rounded-full bg-green" />
            Open to remote roles and collaborations
          </p>

          <h1 className="font-display text-[2.55rem] font-bold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
            I build technology <span className="font-serif text-[1.08em] font-normal italic tracking-normal text-red-ink">everyday</span>{' '}
            Nigerians can actually use.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
            I'm <strong className="font-semibold text-ink">{profile.name}</strong>, an AI engineer and full stack developer,
            founder of ShopPilot and CTO at InnoHealth Technologies. I studied microbiology, taught science, kept records in a
            spare parts shop, then taught myself to code. Now I build AI that understands the way Nigerians speak.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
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

        {/* Tablets and desktops: the big portrait */}
        <div className="hidden md:block">
          <div className="relative mx-auto w-full max-w-[340px]">
            <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2rem] bg-ink/5 dark:bg-white/5" />
            <Photo
              sizes="340px"
              className="aspect-[4/5] w-full rounded-[1.75rem] object-cover object-top shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]"
            />
            <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper px-4 py-2 text-xs font-semibold shadow-lg">
              <MapPin size={14} className="text-red-ink" />
              {profile.location}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8 md:pb-20">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {heroStats.map((s, i) => {
            const Icon = statIcons[s.icon]
            const tone = i % 2 === 0 ? 'bg-red/10 text-red-ink' : 'bg-green/10 text-green'
            return (
              <li
                key={s.label}
                className="reveal is-visible group relative overflow-hidden rounded-2xl border border-line bg-paper/85 p-4 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-red/40 hover:shadow-[0_20px_40px_-25px_rgba(0,0,0,0.35)] sm:p-5"
                style={{ ['--delay' as string]: `${i * 80}ms` }}
              >
                <span className={`grid h-9 w-9 place-items-center rounded-xl ${tone} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                  <Icon size={18} />
                </span>
                <CountUp value={s.value} className="mt-4 block font-display text-[2rem] font-bold leading-none tracking-tight sm:text-4xl" />
                <p className="mt-2 text-sm font-semibold leading-snug">{s.label}</p>
                <p className="mt-1 text-xs leading-snug text-muted">{s.note}</p>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100"
                />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
