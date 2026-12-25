import { Bus, Clock3, MapPin, Moon, Sun } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { GlassIcon } from '@/components/ui/GlassIcon'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal } from '@/components/effects/Reveal'
import { siteContentService } from '@/services/site.service'
import { cn } from '@/lib/utils'

const periodIcon: Record<string, LucideIcon> = { morning: Sun, evening: Moon }

export default function Schedule() {
  const scheduleContent = siteContentService.getSchedule()
  const extras = [
    { item: scheduleContent.extras[0], Icon: MapPin, tone: 'amber' as const },
    { item: scheduleContent.extras[1], Icon: Bus, tone: 'raspberry' as const },
  ].filter((e) => e.item)

  return (
    <section id="schedule" className="relative scroll-mt-20 bg-cream-100 py-24 sm:py-32" aria-labelledby="schedule-heading">
      <Container>
        <SectionHeader
          id="schedule-heading"
          eyebrow="المواعيد والفترات"
          title={scheduleContent.title}
          description={scheduleContent.description}
        />

        {/* Two periods — a light/dark pair, like day and evening */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2 lg:mt-16">
          {scheduleContent.periods.map((period, i) => {
            const dark = i % 2 === 1
            const Icon = periodIcon[period.id] ?? Clock3
            return (
              <Reveal key={period.id} delay={i * 100} className="h-full">
                <article
                  data-tilt="7"
                  data-spotlight={dark || undefined}
                  className={cn(
                    'tilt-glare group relative h-full overflow-hidden rounded-[1.75rem] p-8 sm:p-10',
                    dark ? 'bg-teal-900 text-white' : 'tilt-glare-soft bg-white ring-1 ring-inset ring-cream-300',
                  )}
                >
                  {dark && <div aria-hidden className="pattern-khatim absolute inset-0 opacity-[0.05]" />}
                  {dark && <div aria-hidden className="spotlight-layer" />}
                  <div
                    aria-hidden
                    className={cn(
                      'absolute -left-16 -top-16 h-48 w-48 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-110',
                      dark ? 'bg-teal-400/20' : 'bg-amber-100',
                    )}
                  />
                  <div className="relative flex h-full flex-col">
                    <span
                      className={cn(
                        'flex h-14 w-14 items-center justify-center rounded-full ring-1 ring-inset transition-transform duration-700 group-hover:rotate-12',
                        dark ? 'bg-white/10 text-amber-300 ring-white/15' : 'bg-amber-50 text-amber-600 ring-amber-100',
                      )}
                    >
                      <Icon size={24} strokeWidth={1.75} aria-hidden />
                    </span>
                    <h3 className={cn('mt-10 font-display text-[1.65rem] font-semibold', dark ? 'text-white' : 'text-ink-800')}>
                      {period.title}
                    </h3>
                    <p
                      className={cn(
                        'mt-4 inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium',
                        dark ? 'bg-white/10 text-teal-100' : 'bg-teal-50 text-teal-700',
                      )}
                    >
                      <Clock3 size={14} aria-hidden />
                      {period.time}
                    </p>
                    <p className={cn('mt-5 text-[1rem] leading-relaxed', dark ? 'text-white/70' : 'text-ink-400')}>{period.note}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mx-auto mt-5 grid max-w-5xl gap-5 md:grid-cols-2">
          {extras.map(({ item, Icon, tone }, i) => (
            <Reveal key={item.id ?? i} delay={180 + i * 80}>
              <div data-tilt="5" className="tilt-glare tilt-glare-soft group relative flex items-start gap-5 rounded-[1.5rem] bg-white/60 p-6 ring-1 ring-inset ring-cream-300 transition-colors duration-500 hover:bg-white sm:p-7">
                <GlassIcon variant={tone} size="md">
                  <Icon size={21} strokeWidth={1.75} aria-hidden />
                </GlassIcon>
                <div>
                  <h3 className="font-display text-[1.05rem] font-semibold text-ink-800">{item.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-[1.85] text-ink-400">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
