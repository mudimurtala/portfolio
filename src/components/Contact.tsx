import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail, MessageCircle } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { profile } from '../data/content'
import { Reveal } from './ui'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const channels = [
    { label: 'WhatsApp', value: profile.phone, href: profile.whatsapp, icon: MessageCircle },
    { label: 'LinkedIn', value: 'in/mudimurtala', href: profile.linkedin, icon: Linkedin },
    { label: 'GitHub', value: 'mudimurtala', href: profile.github, icon: Github },
  ]

  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper/60">
            <span className="font-display text-red">07</span>
            <span className="h-px w-8 bg-paper/20" />
            Contact
          </p>
          <h2 className="max-w-4xl font-display text-5xl font-bold leading-[1] tracking-[-0.04em] sm:text-7xl">
            Let's build something <span className="font-serif font-normal italic text-red">people use</span>.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/70 sm:text-lg">
            Hiring, partnering, or just want to talk about tech in Nigeria? My inbox and WhatsApp are open.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full bg-red px-6 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <Mail size={18} className="shrink-0" />
              <span className="truncate">Email me</span>
            </a>
            <button
              onClick={copyEmail}
              className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full border border-paper/20 px-6 py-4 font-semibold transition-colors hover:bg-paper/10"
            >
              {copied ? <Check size={18} className="shrink-0" /> : <Copy size={18} className="shrink-0" />}
              <span className="truncate">{copied ? 'Copied!' : profile.email}</span>
            </button>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-3 sm:grid-cols-3">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 60}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener"
                className="group flex items-center justify-between rounded-2xl border border-paper/15 p-5 transition-colors hover:border-paper/40 hover:bg-paper/5"
              >
                <span className="flex items-center gap-3">
                  <c.icon size={20} className="text-red" />
                  <span>
                    <span className="block text-sm text-paper/60">{c.label}</span>
                    <span className="block font-semibold">{c.value}</span>
                  </span>
                </span>
                <ArrowUpRight size={18} className="text-paper/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <a
            href={profile.cv}
            target="_blank"
            rel="noopener"
            className="mt-6 flex items-center justify-between rounded-2xl bg-paper/5 p-5 transition-colors hover:bg-paper/10"
          >
            <span className="flex items-center gap-3 font-semibold">
              <Download size={20} className="text-red" /> Download my CV (PDF)
            </span>
            <ArrowUpRight size={18} className="text-paper/50" />
          </a>
        </Reveal>
      </div>

      <footer className="border-t border-paper/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-sm text-paper/60">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a
            href="#top"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Back to top
            <ArrowUp size={16} className="transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </footer>
    </section>
  )
}
