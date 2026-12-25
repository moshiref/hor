import { useState } from 'react'
import { ArrowLeft, BookOpen, Heart, ShieldCheck, Sparkles, Star, UserRound } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { siteContentService } from '@/services/site.service'
import { getSiteConfig } from '@/lib/siteStore'
import { useImageUrl } from '@/hooks/useImageUrl'
import { cn } from '@/lib/utils'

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

const toneClasses: Record<Highlight['tone'], string> = {
  raspberry: 'bg-raspberry-50 text-raspberry-600 ring-raspberry-100',
  teal: 'bg-teal-50 text-teal-600 ring-teal-100',
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
}

export default function Hero() {
  const content = siteContentService.getHero()
  const siteConfig = getSiteConfig()
  const logoUrl = useImageUrl(siteConfig.logoMark) ?? siteConfig.logoMark
  const heroImage = useImageUrl(content.image?.src ?? null)
  const [imageFailed, setImageFailed] = useState(false)
  const showPhoto = !!heroImage && !imageFailed

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-cream-100 pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
      aria-labelledby="hero-heading"
    >
      {/* Atmosphere — two soft washes, nothing more */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-raspberry-100/50 blur-[120px]" />
        <div className="absolute -bottom-48 right-1/3 h-[420px] w-[620px] rounded-full bg-amber-100/60 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-ink-100 to-transparent" />
      </div>

      <Container className="relative">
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
              className="enter mt-7 font-display text-[2.75rem] font-bold leading-[1.15] text-ink-800 sm:text-[3.75rem] lg:text-[4.1rem] xl:text-[4.5rem]"
              style={{ '--d': '180ms' } as React.CSSProperties}
            >
              <span className="relative inline-block">
                {content.title}
                <svg
                  aria-hidden
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                  className="draw-line absolute -bottom-2 left-1/2 h-3 w-[62%] -translate-x-1/2 text-amber-400 sm:-bottom-3 sm:h-3.5 lg:left-auto lg:right-0 lg:translate-x-0"
                  style={{ '--d': '900ms' } as React.CSSProperties}
                >
                  <path d="M3 9 C 70 2, 150 2, 297 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" pathLength={1} />
                </svg>
              </span>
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
              <ButtonLink href={content.primaryCta.href} variant="primary" size="lg" className="sm:w-auto">
                {content.primaryCta.label}
                <ArrowLeft size={18} aria-hidden className="transition-transform duration-300 group-hover/btn:-translate-x-1" />
              </ButtonLink>
              <ButtonLink href={content.secondaryCta.href} variant="secondary" size="lg" className="sm:w-auto">
                {content.secondaryCta.label}
              </ButtonLink>
            </div>

            {/* Trust row */}
            <ul
              className="enter mt-12 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-ink-100 pt-8 text-right sm:grid-cols-4 sm:gap-x-3"
              style={{ '--d': '500ms' } as React.CSSProperties}
            >
              {HIGHLIGHTS.map(({ icon: Icon, text, tone }) => (
                <li key={text} className="flex items-center gap-2.5 sm:flex-col sm:items-center sm:text-center lg:flex-row lg:items-center lg:text-right">
                  <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1 ring-inset', toneClasses[tone])}>
                    <Icon size={16} aria-hidden />
                  </span>
                  <span className="text-[0.8125rem] font-medium leading-snug text-ink-600">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== Visual — arch frame ===== */}
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[460px]">
            {/* offset outline arch — art-direction depth */}
            <div
              aria-hidden
              className="arch enter-fade absolute inset-0 translate-x-4 translate-y-4 border-[1.5px] border-amber-300/70 sm:translate-x-6 sm:translate-y-6"
              style={{ '--d': '700ms' } as React.CSSProperties}
            />

            <div
              className="arch arch-reveal relative aspect-[4/5] overflow-hidden bg-cream-200 shadow-[0_40px_80px_-40px_rgba(27,33,53,0.45)]"
              style={{ '--d': '150ms' } as React.CSSProperties}
            >
              {showPhoto ? (
                <>
                  <img
                    src={heroImage}
                    alt={content.image.alt}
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

            {/* Logo medallion */}
            {showPhoto && (
              <div
                className="enter absolute -bottom-7 -right-3 sm:-right-7"
                style={{ '--d': '900ms' } as React.CSSProperties}
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white p-4 shadow-[0_20px_40px_-18px_rgba(27,33,53,0.35)] ring-[6px] ring-cream-100 sm:h-28 sm:w-28">
                  <img src={logoUrl} alt={`شعار ${siteConfig.name}`} className="h-full w-full object-contain" width={96} height={96} />
                </div>
              </div>
            )}

            {/* Badge caption */}
            {content.badge && (
              <div
                className="enter absolute -left-2 top-[14%] sm:-left-10"
                style={{ '--d': '1050ms' } as React.CSSProperties}
              >
                <div className="float-soft flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-3 text-[0.8125rem] font-semibold text-ink-700 shadow-[0_18px_36px_-18px_rgba(27,33,53,0.35)] ring-1 ring-ink-100/70 backdrop-blur">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                    <Sparkles size={15} aria-hidden />
                  </span>
                  {content.badge.text}
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
