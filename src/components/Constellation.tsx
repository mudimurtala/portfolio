import { useEffect, useRef } from 'react'

// Drifting dots that join with thin lines when they are close.
// The pointer (mouse or finger) acts like a magnet: nearby dots
// connect to it in red. It pauses when off screen or in a hidden tab,
// and draws a single still frame for people who prefer reduced motion.

type Dot = { x: number; y: number; vx: number; vy: number }

export default function Constellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -9999, y: -9999, active: false }
    let dots: Dot[] = []
    let width = 0
    let height = 0
    let raf = 0
    let running = false
    let visible = true

    const colours = () => {
      const s = getComputedStyle(document.documentElement)
      return {
        dot: s.getPropertyValue('--dot').trim() || '22 19 15',
        red: s.getPropertyValue('--red').trim() || '#f0303f',
      }
    }
    let palette = colours()

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Fewer dots on small screens keeps phones cool and smooth
      const count = Math.round(Math.min(110, Math.max(36, (width * height) / 11000)))
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }))
    }

    const linkDist = () => (width < 640 ? 90 : 130)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const maxD = linkDist()
      const pull = width < 640 ? 140 : 190

      for (const d of dots) {
        if (!reduced) {
          d.x += d.vx
          d.y += d.vy
          if (d.x < 0 || d.x > width) d.vx *= -1
          if (d.y < 0 || d.y > height) d.vy *= -1
          if (pointer.active) {
            const dx = pointer.x - d.x
            const dy = pointer.y - d.y
            const dist = Math.hypot(dx, dy)
            if (dist < pull && dist > 1) {
              d.x += (dx / dist) * 0.6
              d.y += (dy / dist) * 0.6
            }
          }
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const a = dots[i]
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < maxD * maxD) {
            const alpha = (1 - Math.sqrt(d2) / maxD) * 0.32
            ctx.strokeStyle = `rgb(${palette.dot} / ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
        if (pointer.active) {
          const dist = Math.hypot(a.x - pointer.x, a.y - pointer.y)
          if (dist < pull) {
            ctx.globalAlpha = (1 - dist / pull) * 0.9
            ctx.strokeStyle = palette.red
            ctx.lineWidth = 1.2
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }

      for (const d of dots) {
        const near = pointer.active && Math.hypot(d.x - pointer.x, d.y - pointer.y) < pull
        ctx.fillStyle = near ? palette.red : `rgb(${palette.dot} / 0.55)`
        ctx.beginPath()
        ctx.arc(d.x, d.y, near ? 2.2 : 1.6, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      draw()
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running || reduced || !visible || document.hidden) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const toLocal = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = clientX - rect.left
      pointer.y = clientY - rect.top
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height
    }
    const onPointerMove = (e: PointerEvent) => toLocal(e.clientX, e.clientY)
    const onPointerLeave = () => {
      pointer.active = false
    }
    const onTouchEnd = () => {
      // Let the red lines fade out gently after a tap
      window.setTimeout(() => (pointer.active = false), 900)
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    resize()
    draw()

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)

    const ro = new ResizeObserver(() => {
      resize()
      if (!running) draw()
    })
    ro.observe(canvas)

    const mo = new MutationObserver(() => {
      palette = colours()
      if (!running) draw()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    start()

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      mo.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('touchend', onTouchEnd)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
