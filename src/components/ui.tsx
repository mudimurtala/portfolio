import { useEffect, useRef, type ReactNode } from 'react'

// Fades and lifts its children in when they scroll into view
export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'section' | 'article'
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${className}`}
      style={{ ['--delay' as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

// Counts a number up from zero the first time it scrolls into view.
// Works with values like "150+", "$10k", "96" or "3+".
export function CountUp({ value, className = '' }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/)

  useEffect(() => {
    const el = ref.current
    if (!el || !match) return
    const [, pre, num, post] = match
    const target = parseFloat(num)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.textContent = `${pre}0${post}`
    let raf = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const dur = 1400
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / dur)
        const eased = 1 - Math.pow(1 - t, 3)
        el.textContent = `${pre}${Math.round(target * eased)}${post}`
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  )
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
      <span className="font-display text-red-ink">{index}</span>
      <span className="h-px w-8 bg-line" />
      {children}
    </p>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-muted">
      {children}
    </span>
  )
}
