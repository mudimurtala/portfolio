import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

// Floating button that appears once you scroll down.
// The ring around it fills up as you read through the page.
export default function BackToTop() {
  const [progress, setProgress] = useState(0)
  const [show, setShow] = useState(false)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const y = window.scrollY
        setProgress(max > 0 ? Math.min(1, y / max) : 0)
        setShow(y > window.innerHeight * 0.8)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const r = 26
  const c = 2 * Math.PI * r

  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`group fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-ink text-paper shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1 sm:bottom-8 sm:right-8 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 60 60" aria-hidden>
        <circle cx="30" cy="30" r={r} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="3" />
        <circle
          cx="30"
          cy="30"
          r={r}
          fill="none"
          stroke="var(--red)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - progress)}
        />
      </svg>
      <ArrowUp size={20} className="relative transition-transform group-hover:-translate-y-0.5" />
    </a>
  )
}
