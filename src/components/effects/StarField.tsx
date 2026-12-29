import { useEffect, useMemo, useState } from 'react'

/**
 * StarField — a light, twinkling sky over the whole site.
 * Fixed, pointer-events: none, below the navbar (z-40). Media tiles sit above it
 * (z-[45], see Activities) so the stars never fall on videos. Small four-point sparkles and
 * pin-point dots in the logo colours (mostly gold), each on its own rhythm.
 * Positions are seeded so the layout is stable between renders.
 * Under prefers-reduced-motion the stars stay still and faint (see index.css).
 */

const COLORS = ['#F8D050', '#F8D050', '#F8D050', '#EDBD38', '#F08BBE', '#6EBBE6']

// tiny deterministic PRNG (mulberry32)
function rng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Star = { x: number; y: number; size: number; color: string; delay: number; dur: number; sparkle: boolean; peak: number }

function makeStars(count: number): Star[] {
  const r = rng(20261225)
  return Array.from({ length: count }, () => {
    const sparkle = r() < 0.45
    return {
      x: r() * 100,
      y: r() * 100,
      size: sparkle ? 9 + r() * 9 : 2.5 + r() * 2.5,
      color: COLORS[Math.floor(r() * COLORS.length)],
      delay: -r() * 8,
      dur: 2.8 + r() * 4.2,
      sparkle,
      peak: sparkle ? 0.55 + r() * 0.35 : 0.5 + r() * 0.4,
    }
  })
}

export function StarField() {
  const [count, setCount] = useState(() => (typeof window !== 'undefined' && window.innerWidth < 768 ? 22 : 42))

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => setCount(mq.matches ? 22 : 42)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const stars = useMemo(() => makeStars(count), [count])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {stars.map((s, i) => (
        <span
          key={i}
          className="star absolute"
          style={
            {
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              color: s.color,
              '--peak': s.peak,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.dur}s`,
            } as React.CSSProperties
          }
        >
          {s.sparkle ? (
            <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor">
              <path d="M12 0c.6 6.4 5 11 12 12-7 1-11.4 5.6-12 12-.6-6.4-5-11-12-12 7-1 11.4-5.6 12-12z" />
            </svg>
          ) : (
            <span className="block h-full w-full rounded-full bg-current" />
          )}
        </span>
      ))}
    </div>
  )
}
