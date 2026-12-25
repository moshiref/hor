import { BookOpen, Bus, Clock3, Eye, Heart, Languages, ShieldCheck, Sparkles, Target, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { GlassIcon } from '@/components/ui/GlassIcon'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal } from '@/components/effects/Reveal'
import { siteContentService } from '@/services/site.service'
import type { FeatureIcon } from '@/types/content'

const iconMap: Record<FeatureIcon, LucideIcon> = {
  'book-open': BookOpen,
  languages: Languages,
  clock: Clock3,
  bus: Bus,
  users: Users,
  shield: ShieldCheck,
  heart: Heart,
  star: Sparkles,
}

const iconTone: Record<FeatureIcon, 'raspberry' | 'teal' | 'amber' | 'ink'> = {
  'book-open': 'raspberry',
  languages: 'teal',
  clock: 'amber',
  bus: 'teal',
  users: 'ink',
  shield: 'teal',
  heart: 'raspberry',
  star: 'amber',
}

export default function About() {
  const content = siteContentService.getAbout()
  const visibleFeatures = content.features.filter((f) => f.isVisible).sort((a, b) => a.order - b.order)

  return (
    <section id="about" className="relative scroll-mt-20 bg-white py-24 sm:py-32" aria-labelledby="about-heading">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Copy */}
          <div className="text-center lg:col-span-5 lg:text-right">
            <SectionHeader id="about-heading" eyebrow="من نحن" title={content.title} align="start" />
            <Reveal delay={120}>
              {content.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="mt-6 text-[1.0625rem] leading-[2] text-ink-400 sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>

          {/* Features — hairline grid instead of floating cards */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <ul className="grid overflow-hidden rounded-[1.75rem] bg-ink-100/70 ring-1 ring-ink-100 sm:grid-cols-2 [&>li]:bg-white gap-px">
                {visibleFeatures.map((feature, idx) => {
                  const Icon = iconMap[feature.icon] ?? BookOpen
                  // an odd last item spans both columns so the grid never shows an empty cell
                  const spanLast = visibleFeatures.length % 2 === 1 && idx === visibleFeatures.length - 1
                  return (
                    <li
                      key={feature.id}
                      className={`group p-7 transition-colors duration-500 hover:bg-cream-50 sm:p-8 ${spanLast ? 'sm:col-span-2' : ''}`}
                    >
                      <GlassIcon variant={iconTone[feature.icon] ?? 'teal'} size="md">
                        <Icon size={21} strokeWidth={1.75} aria-hidden />
                      </GlassIcon>
                      <h3 className="mt-6 font-display text-lg font-semibold text-ink-800">{feature.title}</h3>
                      <p className="mt-2 text-[0.95rem] leading-[1.85] text-ink-400">{feature.description}</p>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Vision & Mission */}
        {(content.vision || content.mission) && (
          <div className="mt-20 grid gap-5 md:grid-cols-2 lg:mt-24">
            {content.vision && (
              <Reveal className="h-full">
                <article data-tilt="5" data-spotlight className="tilt-glare relative h-full overflow-hidden rounded-[1.75rem] bg-teal-900 p-8 text-white sm:p-11">
                  <div aria-hidden className="pattern-khatim absolute inset-0 opacity-[0.05]" />
                  <div aria-hidden className="spotlight-layer" />
                  <div aria-hidden className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-teal-500/20 blur-3xl" />
                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-amber-300 ring-1 ring-inset ring-white/15">
                        <Eye size={20} aria-hidden />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-amber-200">الرؤية</h3>
                    </div>
                    <p className="mt-8 font-display text-[1.45rem] font-medium leading-[1.75] text-white sm:text-[1.7rem]">{content.vision}</p>
                  </div>
                </article>
              </Reveal>
            )}
            {content.mission && (
              <Reveal delay={100} className="h-full">
                <article data-tilt="5" className="tilt-glare tilt-glare-soft relative h-full overflow-hidden rounded-[1.75rem] bg-cream-100 p-8 ring-1 ring-inset ring-cream-300 sm:p-11">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-raspberry-600 ring-1 ring-inset ring-cream-300">
                      <Target size={20} aria-hidden />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-raspberry-700">رسالتنا</h3>
                  </div>
                  <p className="mt-8 text-[1.0625rem] leading-[2.05] text-ink-600 sm:text-lg">{content.mission}</p>
                </article>
              </Reveal>
            )}
          </div>
        )}
      </Container>
    </section>
  )
}
