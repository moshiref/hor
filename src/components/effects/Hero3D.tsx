import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Hero3D — real-time WebGL layer for the hero.
 *
 * Glossy extruded khatim (eight-point star) medallions and fine gold rings in the
 * brand palette. They float, follow the pointer, spin up when hovered and drift
 * with scroll. Lazy-loaded (own chunk), paused off-screen / in hidden tabs,
 * a single static frame under prefers-reduced-motion, and silent if WebGL fails.
 */

type Kind = 'star' | 'ring' | 'pearl'
type Def = {
  kind: Kind
  color: string
  metal?: boolean
  /** viewport fractions: x -0.5 (left) … 0.5 (right), y -0.5 (bottom) … 0.5 (top) */
  fx: number
  fy: number
  z: number
  size: number
}

/** world-units multiplier from the size field (tuned so shapes read as small jewels) */
const SCALE = 0.55

const RASPBERRY = '#C8156E'
const PETROL = '#0070A8'
const GOLD = '#EEC13F'
const PEARL = '#FBF3E6'

// Landscape: copy lives on the right (RTL), the arch on the left — shapes frame the arch.
const DESKTOP: Def[] = [
  { kind: 'star', color: RASPBERRY, fx: -0.44, fy: 0.2, z: -0.6, size: 0.62 },
  { kind: 'ring', color: GOLD, metal: true, fx: -0.07, fy: 0.27, z: -1.6, size: 0.42 },
  { kind: 'star', color: PETROL, fx: -0.43, fy: -0.27, z: 0.4, size: 0.5 },
  { kind: 'star', color: GOLD, metal: true, fx: -0.04, fy: -0.3, z: 0.8, size: 0.3 },
  { kind: 'pearl', color: PEARL, fx: -0.3, fy: 0.3, z: -2.4, size: 0.18 },
  { kind: 'ring', color: PETROL, fx: -0.26, fy: -0.42, z: -1.2, size: 0.3 },
  { kind: 'star', color: RASPBERRY, fx: 0.465, fy: -0.36, z: -2.6, size: 0.3 },
  { kind: 'pearl', color: GOLD, metal: true, fx: 0.47, fy: 0.08, z: -3, size: 0.16 },
]

// Portrait: copy on top, arch below — small accents hug the edges.
const MOBILE: Def[] = [
  { kind: 'star', color: RASPBERRY, fx: -0.5, fy: 0.3, z: -0.5, size: 0.62 },
  { kind: 'ring', color: GOLD, metal: true, fx: 0.5, fy: 0.12, z: -1, size: 0.5 },
  { kind: 'star', color: PETROL, fx: 0.48, fy: -0.3, z: 0, size: 0.55 },
  { kind: 'star', color: GOLD, metal: true, fx: -0.48, fy: -0.12, z: 0.4, size: 0.36 },
  { kind: 'pearl', color: PEARL, fx: -0.46, fy: -0.44, z: -1, size: 0.2 },
]

function khatimGeometry() {
  const shape = new THREE.Shape()
  const R = 1
  const r = R * 0.79
  for (let i = 0; i < 16; i++) {
    const rad = i % 2 === 0 ? R : r
    const a = (i / 16) * Math.PI * 2 + Math.PI / 2
    const x = Math.cos(a) * rad
    const y = Math.sin(a) * rad
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  // a small round window in the centre — reads as a jewel-like medallion
  const hole = new THREE.Path()
  hole.absarc(0, 0, 0.3, 0, Math.PI * 2, true)
  shape.holes.push(hole)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.06,
    bevelSegments: 4,
    curveSegments: 24,
  })
  geo.center()
  return geo
}

export default function Hero3D({ className = '' }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const section = host?.parentElement
    if (!host || !section) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      return // no WebGL — the CSS design stands on its own
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0, 10)

    const key = new THREE.DirectionalLight('#fff6ea', 1.4)
    key.position.set(-4, 6, 8)
    scene.add(key)
    scene.add(new THREE.AmbientLight('#ffffff', 0.25))

    const starGeo = khatimGeometry()
    const ringGeo = new THREE.TorusGeometry(1, 0.11, 24, 96)
    const pearlGeo = new THREE.SphereGeometry(1, 48, 48)
    const materials = new Map<string, THREE.Material>()
    const materialFor = (d: Def) => {
      const k = `${d.color}-${d.metal ? 'm' : 'g'}`
      let m = materials.get(k)
      if (!m) {
        m = d.metal
          ? new THREE.MeshPhysicalMaterial({ color: d.color, metalness: 0.95, roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.2 })
          : new THREE.MeshPhysicalMaterial({ color: d.color, metalness: 0.05, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12, sheen: 0.4 })
        materials.set(k, m)
      }
      return m
    }

    const root = new THREE.Group()
    scene.add(root)

    type Item = {
      mesh: THREE.Mesh
      def: Def
      base: THREE.Vector3
      spin: THREE.Vector3
      phase: number
      hover: number
    }
    let items: Item[] = []
    let layout: 'desktop' | 'mobile' | null = null

    const build = (mode: 'desktop' | 'mobile') => {
      if (mode === layout) return
      layout = mode
      items.forEach((it) => root.remove(it.mesh))
      const defs = mode === 'desktop' ? DESKTOP : MOBILE
      items = defs.map((def, i) => {
        const geo = def.kind === 'star' ? starGeo : def.kind === 'ring' ? ringGeo : pearlGeo
        const mesh = new THREE.Mesh(geo, materialFor(def))
        mesh.rotation.set(Math.random() * 0.8 - 0.4, Math.random() * Math.PI, Math.random() * Math.PI)
        root.add(mesh)
        return {
          mesh,
          def,
          base: new THREE.Vector3(),
          spin: new THREE.Vector3(0.12 + (i % 3) * 0.05, 0.18 + (i % 2) * 0.08, 0.04),
          phase: i * 1.37,
          hover: 0,
        }
      })
    }

    let vw = 1
    let vh = 1
    const place = () => {
      const w = host.clientWidth || 1
      const h = host.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      build(w / h >= 1 && w >= 1024 ? 'desktop' : 'mobile')
      vh = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z
      vw = vh * camera.aspect
      const unit = Math.min(vw, vh * 1.6) / 10 * SCALE
      items.forEach((it) => {
        // shapes further back are spread wider so they stay at the same screen position
        const k = (camera.position.z - it.def.z) / camera.position.z
        it.base.set(it.def.fx * vw * k, it.def.fy * vh * k, it.def.z)
        it.mesh.scale.setScalar(it.def.size * unit)
      })
    }
    place()

    // ---------- interaction ----------
    const pointer = new THREE.Vector2(0, 0) // -1..1, for parallax
    const ndc = new THREE.Vector2(9, 9) // for raycasting hover
    const ray = new THREE.Raycaster()
    let hovered: Item | null = null

    const onPointer = (e: PointerEvent) => {
      const r = section.getBoundingClientRect()
      if (e.clientY < r.top || e.clientY > r.bottom) {
        ndc.set(9, 9)
        return
      }
      pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1))
      const hr = host.getBoundingClientRect()
      ndc.set(((e.clientX - hr.left) / hr.width) * 2 - 1, -(((e.clientY - hr.top) / hr.height) * 2 - 1))
      wake()
    }
    if (!coarse && !reduced) window.addEventListener('pointermove', onPointer, { passive: true })

    let scrollK = 0
    const onScroll = () => {
      const r = section.getBoundingClientRect()
      scrollK = THREE.MathUtils.clamp(-r.top / Math.max(r.height, 1), 0, 1.2)
      wake()
    }
    if (!reduced) window.addEventListener('scroll', onScroll, { passive: true })

    // ---------- loop ----------
    const clock = new THREE.Clock()
    let raf: number | null = null
    let visible = true
    let elapsed = 0
    const camTarget = new THREE.Vector3()

    const frame = () => {
      raf = null
      const dt = Math.min(clock.getDelta(), 0.05)
      elapsed += dt

      camTarget.set(pointer.x * 0.55, pointer.y * 0.35, 10)
      camera.position.lerp(camTarget, 0.05)
      camera.lookAt(0, 0, 0)
      root.position.y = THREE.MathUtils.lerp(root.position.y, scrollK * vh * 0.35, 0.12)

      if (!coarse) {
        ray.setFromCamera(ndc, camera)
        const hit = ray.intersectObjects(items.map((i) => i.mesh), false)[0]
        hovered = hit ? (items.find((i) => i.mesh === hit.object) ?? null) : null
      }

      items.forEach((it) => {
        it.hover = THREE.MathUtils.lerp(it.hover, it === hovered ? 1 : 0, 0.08)
        const boost = 1 + it.hover * 7
        it.mesh.rotation.x += it.spin.x * dt * boost
        it.mesh.rotation.y += it.spin.y * dt * boost
        it.mesh.rotation.z += it.spin.z * dt
        const float = Math.sin(elapsed * 0.8 + it.phase) * 0.12
        const depth = 1 + (it.def.z + 3) * 0.12
        it.mesh.position.set(
          it.base.x + pointer.x * 0.18 * depth,
          it.base.y + float + pointer.y * 0.12 * depth,
          it.base.z + it.hover * 0.8,
        )
        const s = it.def.size * (Math.min(vw, vh * 1.6) / 10) * SCALE * (1 + it.hover * 0.14)
        it.mesh.scale.setScalar(s)
      })

      renderer.render(scene, camera)
      if (!reduced && visible && !document.hidden) raf = requestAnimationFrame(frame)
    }
    const wake = () => {
      if (raf == null && visible && !document.hidden && !reduced) {
        clock.getDelta()
        raf = requestAnimationFrame(frame)
      }
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) wake()
    })
    io.observe(section)
    const onVis = () => !document.hidden && wake()
    document.addEventListener('visibilitychange', onVis)
    const ro = new ResizeObserver(() => {
      place()
      if (reduced) frame()
    })
    ro.observe(host)

    // fade in once the first frame is ready
    host.style.opacity = '0'
    requestAnimationFrame(() => {
      frame()
      host.style.transition = 'opacity 1.4s ease'
      host.style.opacity = '1'
    })

    return () => {
      if (raf) cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
      starGeo.dispose()
      ringGeo.dispose()
      pearlGeo.dispose()
      materials.forEach((m) => m.dispose())
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} aria-hidden className={`pointer-events-none ${className}`} />
}
