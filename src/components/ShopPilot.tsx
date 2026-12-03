import { ArrowUpRight, AudioLines, Check, Cloud, MessageCircle, Mic, PlayCircle } from 'lucide-react'
import { shoppilot } from '../data/content'
import { CountUp, Reveal } from './ui'

function Phone({ name, alt, className = '' }: { name: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[2rem] border-[6px] border-[#1c2a52] bg-[#0b141a] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ${className}`}>
      <picture>
        <source type="image/webp" srcSet={`/images/${name}.webp`} />
        <img
          src={`/images/${name}.jpg`}
          alt={alt}
          width={576}
          height={1208}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </picture>
    </div>
  )
}

function RealChats() {
  return (
    <div className="relative mx-auto w-full max-w-[300px] md:max-w-[420px]">
      <Phone
        name="shoppilot-bread-sale"
        alt="ShopPilot on WhatsApp turning a voice note into a saved sale of 2 loaves of bread for NGN 2,000"
        className="absolute left-0 top-12 hidden w-[68%] -rotate-6 opacity-80 lg:block"
      />
      <Phone
        name="shoppilot-part-payment"
        alt="ShopPilot on WhatsApp understanding a voice note about a customer's part payment: NGN 300 paid, NGN 400 still owing"
        className="relative w-full lg:ml-auto lg:w-[76%] lg:rotate-2"
      />
      <span className="absolute -left-3 top-[14%] rounded-full bg-[#ffc53d] px-3 py-1.5 text-xs font-bold text-[#10204a] shadow-lg lg:left-[18%]">
        🎙️ From a voice note
      </span>
    </div>
  )
}

export default function ShopPilot() {
  return (
    <section id="shoppilot" className="relative overflow-hidden bg-[#10204a] py-20 text-white md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#ffc53d]/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
            <span className="font-display text-[#ffc53d]">02</span>
            <span className="h-px w-8 bg-white/20" />
            Flagship project
          </p>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              ShopPilot: bookkeeping by <span className="font-serif font-normal italic text-[#ffc53d]">just talking</span> on
              WhatsApp.
            </h2>
            <span className="w-fit shrink-0 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/80">
              Founder and lead engineer · 2026
            </span>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <Reveal>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#ffc53d]">Why I built it</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/85">{shoppilot.story}</p>
            </Reveal>

            <ol className="mt-10 space-y-6">
              {shoppilot.steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 80} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 font-display text-sm font-bold text-[#ffc53d]">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold">{s.title}</p>
                    <p className="mt-1 leading-relaxed text-white/70">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal delay={120}>
            <RealChats />
            <p className="mt-5 text-center text-xs text-white/55">Real ShopPilot chats on WhatsApp, recorded by voice note</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-4">
          <Reveal className="md:col-span-2 md:row-span-2">
            <div className="flex h-full flex-col rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#ffc53d]">Real traction</p>
              <p className="mt-3 font-display text-2xl font-semibold leading-snug sm:text-3xl">
                Traders don't just try it. Most of them keep using it.
              </p>
              <div className="mt-8 space-y-6">
                {[
                  { label: 'Traders who have tried ShopPilot', value: '150+', width: '100%', tone: 'bg-white/25' },
                  { label: 'Active users today', value: '96', width: '64%', tone: 'bg-[#ffc53d]' },
                ].map((b) => (
                  <div key={b.label}>
                    <div className="flex items-end justify-between gap-4">
                      <span className="text-sm text-white/75">{b.label}</span>
                      <CountUp value={b.value} className="font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl" />
                    </div>
                    <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
                      <div className={`grow-bar h-full rounded-full ${b.tone}`} style={{ ['--w' as string]: b.width }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-auto pt-8 text-sm text-white/60">Mostly market traders in Ilorin, onboarded by me and a team of field agents.</p>
            </div>
          </Reveal>

          <Reveal delay={80} className="md:col-span-2">
            <div className="h-full rounded-3xl bg-[#ffc53d] p-6 text-[#10204a] sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-5xl font-bold leading-none tracking-tight">
                    <CountUp value="4" />
                  </p>
                  <p className="mt-2 font-semibold">languages it understands, by text or voice note</p>
                </div>
                <Mic size={28} className="shrink-0" />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {['English', 'Pidgin', 'Yoruba', 'Hausa'].map((l) => (
                  <span key={l} className="rounded-full bg-[#10204a] px-3.5 py-1.5 text-sm font-semibold text-[#ffc53d]">
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={160} className="md:col-span-2">
            <div className="flex h-full items-center gap-5 rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10 sm:p-7">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#ffc53d]">
                <Cloud size={26} />
              </span>
              <div>
                <p className="font-display text-4xl font-bold leading-none tracking-tight">
                  <CountUp value="$10k" />
                </p>
                <p className="mt-2 text-white/75">in AWS Activate credits. ShopPilot runs in production on AWS.</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-16 overflow-hidden rounded-3xl bg-white/[0.06] ring-1 ring-white/10">
            <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1.05fr_0.95fr] md:gap-10">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#ffc53d]">
                  <AudioLines size={18} /> Our own speech model
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug sm:text-3xl">
                  Speech to text that understands Yoruba, Hausa and Pidgin.
                </h3>
                <p className="mt-4 leading-relaxed text-white/75">{shoppilot.speechModel.story}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {shoppilot.speechModel.stack.map((t) => (
                    <span key={t} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/85">
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={shoppilot.speechModel.record}
                  target="_blank"
                  rel="noopener"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#ffc53d] underline-offset-4 hover:underline"
                >
                  See the voice data page <ArrowUpRight size={16} />
                </a>
              </div>

              <div>
                <ul className="grid grid-cols-2 gap-3">
                  {shoppilot.speechModel.results.map((r, i) => (
                    <li
                      key={r.label}
                      className={`rounded-2xl p-4 ${i === 0 ? 'col-span-2 bg-[#ffc53d] text-[#10204a]' : 'bg-white/[0.06] ring-1 ring-white/10'} ${
                        i > 0 && i === shoppilot.speechModel.results.length - 1 && i % 2 === 1 ? 'col-span-2' : ''
                      }`}
                    >
                      <p className={`font-display font-bold leading-none tracking-tight ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>
                        {r.value}
                      </p>
                      <p className={`mt-2 text-sm leading-snug ${i === 0 ? 'font-semibold' : 'text-white/70'}`}>{r.label}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-white/55">Word error rate by language</p>
                <ul className="mt-3 space-y-2.5">
                  {shoppilot.speechModel.perLanguage.map((l) => (
                    <li key={l.lang} className="flex items-center gap-3 text-sm">
                      <span className="w-14 shrink-0 text-white/80">{l.lang}</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                        <span className="block h-full rounded-full bg-[#ffc53d]" style={{ width: `${parseFloat(l.wer) * 3}%` }} />
                      </span>
                      <span className="w-12 shrink-0 text-right font-semibold">{l.wer}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-white/50">Lower is better. Yoruba is next on my list.</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <Reveal>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/60">What it does</h3>
            <ul className="mt-4 space-y-3">
              {shoppilot.features.map((f) => (
                <li key={f} className="flex gap-3 text-white/85">
                  <Check size={18} className="mt-0.5 shrink-0 text-[#ffc53d]" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/60">Built with</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {shoppilot.stack.map((t) => (
                <li key={t} className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-2 text-[0.8rem] font-medium text-white/85 ring-1 ring-white/10">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ffc53d]" />
                  <span className="leading-tight">{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-white/70">
              Selected for the federally backed iDICE Startup Bridge Founders Lab and awarded its $4,000 Base Grant as one of 50 startups chosen nationwide. Registered as ShopPilot Technologies, and
              running in production on AWS with every push deployed automatically.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <a
              href={shoppilot.whatsapp}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffc53d] px-7 py-4 font-semibold text-[#10204a] transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle size={18} /> Try it on WhatsApp
            </a>
            <a
              href={shoppilot.demo}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 font-semibold transition-colors hover:bg-white/10"
            >
              <PlayCircle size={18} /> Watch the demo
            </a>
            <a
              href={shoppilot.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 font-semibold transition-colors hover:bg-white/10"
            >
              shoppilotng.com <ArrowUpRight size={18} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

