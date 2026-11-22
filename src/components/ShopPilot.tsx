import { ArrowUpRight, Check, MessageCircle, PlayCircle } from 'lucide-react'
import { shoppilot } from '../data/content'
import { Reveal } from './ui'

function ChatMock() {
  return (
    <div className="mx-auto w-full max-w-[320px] rounded-[2rem] border border-white/10 bg-[#0b141a] p-3 shadow-2xl">
      <div className="flex items-center gap-3 rounded-2xl bg-[#1f2c34] px-3 py-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#ffc53d] text-xs font-bold text-[#10204a]">SP</span>
        <div>
          <p className="text-sm font-semibold text-white">ShopPilot</p>
          <p className="text-[11px] text-white/50">online</p>
        </div>
      </div>
      <div className="space-y-2.5 px-1 py-4 text-[13px] leading-snug">
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-3 py-2 text-white">
          I sold 2 bags of rice for 30k, Musa took one carton of indomie on credit
        </p>
        <div className="w-fit max-w-[90%] rounded-2xl rounded-tl-sm bg-[#1f2c34] px-3 py-2 text-white/90">
          <p className="font-semibold text-white">Please confirm 👇</p>
          <p className="mt-1">🟢 Sale: Rice, 2 bags, ₦30,000</p>
          <p>🟠 Debt: Musa, Indomie, 1 carton</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5 text-center text-[12px] font-semibold text-[#53bdeb]">
            <span className="rounded-lg bg-white/5 py-1.5">Confirm</span>
            <span className="rounded-lg bg-white/5 py-1.5">Cancel</span>
          </div>
        </div>
        <p className="ml-auto w-fit rounded-2xl rounded-tr-sm bg-[#005c4b] px-3 py-2 text-white">summary</p>
        <div className="w-fit max-w-[90%] rounded-2xl rounded-tl-sm bg-[#1f2c34] px-3 py-2 text-white/90">
          <p className="font-semibold text-white">Today so far</p>
          <p className="mt-1">Sales: ₦30,000</p>
          <p>Owed to you: 1 customer</p>
        </div>
      </div>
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
              Founder and lead developer · 2026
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
            <ChatMock />
            <p className="mt-4 text-center text-xs text-white/50">An example chat, simplified</p>
          </Reveal>
        </div>

        <Reveal>
          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-4">
            {shoppilot.numbers.map((n) => (
              <div key={n.label} className="bg-[#10204a] p-6">
                <dt className="sr-only">{n.label}</dt>
                <dd className="font-display text-4xl font-bold tracking-tight text-[#ffc53d] sm:text-5xl">{n.value}</dd>
                <dd className="mt-1 text-sm text-white/70">{n.label}</dd>
              </div>
            ))}
          </dl>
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
            <div className="mt-4 flex flex-wrap gap-2">
              {shoppilot.stack.map((t) => (
                <span key={t} className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/85">
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-6 leading-relaxed text-white/70">
              Selected for the federally backed iDICE Startup Bridge Founders Lab, registered as ShopPilot Technologies, and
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

