import { useState } from 'react'
import { ArrowLeft, BookOpen, Heart, ShieldCheck, Sparkles, Star, UserRound } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { siteContentService } from '@/services/site.service'
import { getSiteConfig } from '@/lib/siteStore'
import { useImageUrl } from '@/hooks/useImageUrl'
import { cn } from '@/lib/utils'
import { heroContent as defaultHero } from '@/data/site-content'

// The original stock photo, which may still be saved in the CMS from before the
// current default. Anything else (an admin upload) is respected.
const LEGACY_HERO_IMAGE = 'pexels-photo-8535593'

type Highlight = {
  icon: typeof Heart
  text: string
  tone: 'raspberry' | 'teal' | 'amber'
}

// The four promises that used to orbit the logo — now a calm trust row.
const HIGHLIGHTS: Highlight[] = [
  { icon: Heart, text: 'بيئة حنونة وآمنة', tone: 'raspberry' },
  { icon: BookOpen, text: 'قرآن وحروف بفرح', tone: 'teal' },
  { icon: Star, text: 'ننمّي الثقة والإبداع', tone: 'amber' },
  { icon: ShieldCheck, text: 'رعاية بكل حب', tone: 'raspberry' },
]

// Where each promise floats around the arch: position, depth (px) and float rhythm.
const ORBIT: { pos: string; z: number; shift: number; delay: number; dur: number }[] = [
  { pos: '-right-2 top-[15%] sm:-right-14 sm:top-[7%]', z: 120, shift: 12, delay: 1150, dur: 7 },
  { pos: '-left-2 bottom-[24%] sm:-left-20 sm:bottom-auto sm:top-[40%]', z: 160, shift: 18, delay: 1300, dur: 8.5 },
  { pos: '-right-2 bottom-[17%] sm:-right-16 sm:bottom-auto sm:top-[58%]', z: 100, shift: 10, delay: 1450, dur: 7.8 },
  { pos: '-left-2 bottom-[3%] sm:-left-12 sm:bottom-[6%]', z: 140, shift: 15, delay: 1600, dur: 9 },
]

const toneClasses: Record<Highlight['tone'], string> = {
  raspberry: 'bg-raspberry-50 text-raspberry-600 ring-raspberry-100',
  teal: 'bg-teal-50 text-teal-600 ring-teal-100',
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
}

export default function Hero() {
  const content = siteContentService.getHero()
  const siteConfig = getSiteConfig()
  const logoUrl = useImageUrl(siteConfig.logoMark) ?? siteConfig.logoMark
  const storedSrc = content.image?.src
  const isLegacy = !storedSrc || storedSrc.includes(LEGACY_HERO_IMAGE)
  const heroImage = useImageUrl(isLegacy ? defaultHero.image.src : storedSrc)
  const heroAlt = isLegacy ? defaultHero.image.alt : content.image.alt
  const [imageFailed, setImageFailed] = useState(false)
  const showPhoto = !!heroImage && !imageFailed

  return (
    <section
      id="hero"
      data-depth-scene
      className="relative overflow-hidden bg-cream-100 pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
      aria-labelledby="hero-heading"
    >
      {/* Atmosphere — two soft washes, nothing more */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-raspberry-100/50 blur-[120px]" />
        <div className="absolute -bottom-48 right-1/3 h-[420px] w-[620px] rounded-full bg-amber-100/60 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-ink-100 to-transparent" />
      </div>


      <Container className="relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-20">
          {/* ===== Copy ===== */}
          <div className="text-center lg:text-right">
            <p
              className="enter inline-flex items-center gap-2.5 rounded-full bg-white/80 py-1.5 pe-4 ps-1.5 text-[0.8125rem] font-medium text-ink-600 ring-1 ring-ink-100 backdrop-blur"
              style={{ '--d': '80ms' } as React.CSSProperties}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                <UserRound size={14} aria-hidden />
              </span>
              {content.eyebrow}
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500 pulse-dot" aria-hidden />
            </p>

            <h1
              id="hero-heading"
              className="enter mt-7 font-display text-[2.75rem] font-bold leading-[1.15] text-teal-600 sm:text-[3.75rem] lg:text-[4.1rem] xl:text-[4.5rem]"
              style={{ '--d': '180ms' } as React.CSSProperties}
            >
              {content.title}
            </h1>

            <p
              className="enter mx-auto mt-8 max-w-xl text-[1.075rem] leading-[1.95] text-ink-400 sm:text-[1.2rem] lg:mx-0"
              style={{ '--d': '280ms' } as React.CSSProperties}
            >
              {content.description}
            </p>

            <div
              className="enter mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
              style={{ '--d': '380ms' } as React.CSSProperties}
            >
              <ButtonLink href={content.primaryCta.href} variant="primary" size="lg" className="sm:w-auto" data-magnetic>
                {content.primaryCta.label}
                <ArrowLeft size={18} aria-hidden className="transition-transform duration-300 group-hover/btn:-translate-x-1" />
              </ButtonLink>
              <ButtonLink href={content.secondaryCta.href} variant="secondary" size="lg" className="sm:w-auto" data-magnetic>
                {content.secondaryCta.label}
              </ButtonLink>
            </div>

          </div>

          {/* ===== Visual — arch frame on a 3D rig that turns with the pointer ===== */}
          <div className="depth-stage relative mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[460px]">
            <div className="depth-rig relative">
              {/* offset outline arch — sits behind the photo */}
              <div
                aria-hidden
                className="depth-layer absolute inset-0"
                style={{ '--z': '-70px', '--shift': '-10px' } as React.CSSProperties}
              >
                <div
                  className="arch enter-fade absolute inset-0 translate-x-4 translate-y-4 border-[1.5px] border-amber-300/70 sm:translate-x-6 sm:translate-y-6"
                  style={{ '--d': '700ms' } as React.CSSProperties}
                />
              </div>

              {/* photo */}
              <div className="depth-layer relative" style={{ '--z': '0px' } as React.CSSProperties}>
                <div
                  className="arch arch-reveal relative aspect-[4/5] overflow-hidden bg-cream-200 shadow-[0_40px_80px_-40px_rgba(27,33,53,0.45)]"
                  style={{ '--d': '150ms' } as React.CSSProperties}
                >
                  {showPhoto ? (
                    <>
                      <img
                        src={heroImage}
                        alt={heroAlt}
                        className="img-settle absolute inset-0 h-full w-full object-cover"
                        width={920}
                        height={1150}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        onError={() => setImageFailed(true)}
                      />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-900/25 via-transparent to-transparent" />
                    </>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-white to-cream-200">
                      <img
                        src={logoUrl}
                        alt={`شعار ${siteConfig.name}`}
                        className="h-auto w-[62%] object-contain"
                        width={280}
                        height={280}
                        loading="eager"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Logo medallion — floats in front */}
              {showPhoto && (
                <div
                  className="depth-layer absolute -bottom-7 -right-3 sm:-right-7"
                  style={{ '--z': '90px', '--shift': '8px' } as React.CSSProperties}
                >
                  <div className="enter" style={{ '--d': '900ms' } as React.CSSProperties}>
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white p-4 shadow-[0_20px_40px_-18px_rgba(27,33,53,0.35)] ring-[6px] ring-cream-100 sm:h-28 sm:w-28">
                      <img src={logoUrl} alt={`شعار ${siteConfig.name}`} className="h-full w-full object-contain" width={96} height={96} />
                    </div>
                  </div>
                </div>
              )}

              {/* Badge caption — furthest forward */}
              {content.badge && (
                <div
                  className="depth-layer absolute -left-2 top-[3%] sm:-left-10 sm:top-[14%]"
                  style={{ '--z': '130px', '--shift': '14px' } as React.CSSProperties}
                >
                  <div className="enter" style={{ '--d': '1050ms' } as React.CSSProperties}>
                    <div className="float-3d flex items-center gap-2 rounded-2xl bg-white/95 py-2 pe-3 ps-2 text-[0.75rem] font-semibold whitespace-nowrap text-ink-700 sm:gap-2.5 sm:px-4 sm:py-3 sm:text-[0.8125rem] shadow-[0_18px_36px_-18px_rgba(27,33,53,0.35)] ring-1 ring-ink-100/70">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-50 text-amber-600 sm:h-8 sm:w-8">
                        <Sparkles size={15} aria-hidden />
                      </span>
                      {content.badge.text}
                    </div>
                  </div>
                </div>
              )}

              {/* The four promises — floating around the photo, each at its own depth */}
              <ul aria-label="مزايا المركز" className="contents">
                {HIGHLIGHTS.map(({ icon: Icon, text, tone }, i) => {
                  const o = ORBIT[i]
                  return (
                    <li
                      key={text}
                      className={cn('depth-layer absolute z-10', o.pos)}
                      style={{ '--z': `${o.z}px`, '--shift': `${o.shift}px` } as React.CSSProperties}
                    >
                      <div className="enter" style={{ '--d': `${o.delay}ms` } as React.CSSProperties}>
                        <div
                          className="float-3d flex items-center gap-2 rounded-2xl bg-white/95 py-2 pe-3 ps-2 text-[0.75rem] font-semibold whitespace-nowrap text-ink-700 shadow-[0_18px_36px_-18px_rgba(27,33,53,0.4)] ring-1 ring-ink-100/70 sm:gap-2.5 sm:py-2.5 sm:pe-4 sm:text-[0.8125rem]"
                          style={{ animationDuration: `${o.dur}s`, animationDelay: `${-i * 1.7}s` }}
                        >
                          <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full ring-1 ring-inset sm:h-8 sm:w-8', toneClasses[tone])}>
                            <Icon size={14} aria-hidden />
                          </span>
                          {text}
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
