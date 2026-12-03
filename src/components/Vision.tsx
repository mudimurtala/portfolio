import { useEffect, useState } from 'react'
import { greetings } from '../data/content'
import { Reveal, SectionLabel } from './ui'

export default function Vision() {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI((n) => (n + 1) % greetings.length), 2200)
    return () => window.clearInterval(t)
  }, [])

  const g = greetings[i]

  return (
    <section id="vision" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <Reveal>
        <SectionLabel index="06">What's next</SectionLabel>
      </Reveal>
      <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:items-center">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-red p-8 text-white sm:p-12">
            <span aria-hidden className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full border-[40px] border-white/10" />
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/75">Say hello in</p>
            <p className="mt-2 h-6 text-sm font-semibold text-white/90" aria-live="polite">{g.lang}</p>
            <p key={g.word} className="word-in mt-4 font-display text-6xl font-bold tracking-[-0.03em] sm:text-7xl">
              {g.word}
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            AI that understands <span className="font-serif font-normal italic text-red-ink">how we talk</span>.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
            Millions of Nigerians will never type a perfect English prompt. They speak Hausa, Yoruba, Igbo and Pidgin, and
            they deserve AI that meets them there.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            I've started with ShopPilot's own speech model for Yoruba, Hausa and Pidgin, and I test it myself as a native
            Yoruba and near native Hausa speaker. Yoruba, with its tones, is still the hardest of the three, so that is where
            I'm pushing next. Beyond the models, I want to help more Nigerians change how they think about and use technology.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
