import { useEffect } from 'react'

/**
 * Interactive3D — one delegated, rAF-throttled pointer listener that powers every
 * pointer-driven 3D effect on the page (styles live in index.css):
 *
 *  [data-tilt]        perspective tilt + moving glare            → --rx --ry --gx --gy
 *  [data-spotlight]   soft light that follows the cursor         → --sx --sy
 *  [data-magnetic]    button gently pulled toward the cursor     → transform
 *  [data-depth-scene] eased pointer position for layered depth   → --px --py (-1…1)
 *
 * Disabled on touch devices and under prefers-reduced-motion.
 */
const MAX_TILT = 8
const MAX_TILT_WIDTH = 960

export function Interactive3D() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    let x = 0
    let y = 0
    let target: Element | null = null
    let raf: number | null = null

    let tiltEl: HTMLElement | null = null
    let magnetEl: HTMLElement | null = null
    const scenes = new Map<HTMLElement, { px: number; py: number; tx: number; ty: number }>()

    const resetTilt = (el: HTMLElement) => {
      el.classList.remove('is-tilting')
      el.style.removeProperty('--rx')
      el.style.removeProperty('--ry')
    }
    const resetMagnet = (el: HTMLElement) => {
      el.style.transform = ''
    }

    const tick = () => {
      raf = null
      const t = target

      // --- tilt
      const tilt = t?.closest<HTMLElement>('[data-tilt]') ?? null
      const tiltOk = tilt && tilt.offsetWidth <= MAX_TILT_WIDTH ? tilt : null
      if (tiltOk !== tiltEl) {
        if (tiltEl) resetTilt(tiltEl)
        tiltEl = tiltOk
        tiltEl?.classList.add('is-tilting')
      }
      if (tiltEl) {
        const r = tiltEl.getBoundingClientRect()
        const nx = (x - r.left) / r.width
        const ny = (y - r.top) / r.height
        const max = Number(tiltEl.dataset.tilt) || MAX_TILT
        tiltEl.style.setProperty('--rx', `${((0.5 - ny) * max).toFixed(2)}deg`)
        tiltEl.style.setProperty('--ry', `${((nx - 0.5) * max).toFixed(2)}deg`)
        tiltEl.style.setProperty('--gx', `${(nx * 100).toFixed(1)}%`)
        tiltEl.style.setProperty('--gy', `${(ny * 100).toFixed(1)}%`)
      }

      // --- spotlight
      const spot = t?.closest<HTMLElement>('[data-spotlight]')
      if (spot) {
        const r = spot.getBoundingClientRect()
        spot.style.setProperty('--sx', `${x - r.left}px`)
        spot.style.setProperty('--sy', `${y - r.top}px`)
      }

      // --- magnetic
      const mag = t?.closest<HTMLElement>('[data-magnetic]') ?? null
      if (mag !== magnetEl) {
        if (magnetEl) resetMagnet(magnetEl)
        magnetEl = mag
      }
      if (magnetEl) {
        const r = magnetEl.getBoundingClientRect()
        const dx = x - (r.left + r.width / 2)
        const dy = y - (r.top + r.height / 2)
        magnetEl.style.transform = `translate3d(${(dx * 0.22).toFixed(1)}px, ${(dy * 0.3).toFixed(1)}px, 0)`
      }

      // --- depth scenes (eased)
      let moving = false
      document.querySelectorAll<HTMLElement>('[data-depth-scene]').forEach((el) => {
        let s = scenes.get(el)
        if (!s) {
          s = { px: 0, py: 0, tx: 0, ty: 0 }
          scenes.set(el, s)
        }
        const r = el.getBoundingClientRect()
        const inside = y >= r.top && y <= r.bottom
        s.tx = inside ? ((x - r.left) / r.width) * 2 - 1 : 0
        s.ty = inside ? ((y - r.top) / r.height) * 2 - 1 : 0
        s.px += (s.tx - s.px) * 0.09
        s.py += (s.ty - s.py) * 0.09
        el.style.setProperty('--px', s.px.toFixed(4))
        el.style.setProperty('--py', s.py.toFixed(4))
        if (Math.abs(s.tx - s.px) > 0.001 || Math.abs(s.ty - s.py) > 0.001) moving = true
      })
      if (moving) raf = requestAnimationFrame(tick)
    }

    const schedule = () => {
      if (raf == null) raf = requestAnimationFrame(tick)
    }
    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      target = e.target as Element | null
      schedule()
    }
    const onLeave = () => {
      target = null
      x = -9999
      y = -9999
      schedule()
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
      if (tiltEl) resetTilt(tiltEl)
      if (magnetEl) resetMagnet(magnetEl)
    }
  }, [])

  return null
}
