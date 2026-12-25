import { BookOpen, Heart, Languages, Sparkles, Users, ShieldCheck, Clock3, Bus } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { GlassIcon } from '@/components/ui/GlassIcon'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal } from '@/components/effects/Reveal'
import { siteContentService } from '@/services/site.service'
import { useImageUrl } from '@/hooks/useImageUrl'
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

const arabicIndex = (n: number) => n.toLocaleString('ar-SA', { minimumIntegerDigits: 2, useGrouping: false })

type ProgramItem = ReturnType<typeof siteContentService.getPrograms>['programs'][number]

function ProgramCard({ program, index }: { program: ProgramItem; index: number }) {
  const imageUrl = useImageUrl((program as unknown as { image?: string }).image ?? null)
  const Icon = iconMap[program.icon] ?? BookOpen
  return (
    <Reveal delay={(index % 3) * 90} className="h-full">
      <article data-tilt className="tilt-glare tilt-glare-soft group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white p-7 ring-1 ring-ink-100/80 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-lift sm:p-8">
        {imageUrl ? (
          <div className="-mx-7 -mt-7 mb-7 aspect-[16/10] overflow-hidden bg-cream-100 sm:-mx-8 sm:-mt-8">
            <img
              src={imageUrl}
              alt={program.title}
              className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : (
          <div className="mb-10 flex items-start justify-between">
            <GlassIcon variant={iconTone[program.icon] ?? 'raspberry'} size="lg">
              <Icon size={22} strokeWidth={1.75} aria-hidden />
            </GlassIcon>
            <span aria-hidden className="font-display text-[2.25rem] font-light leading-none text-ink-100 transition-colors duration-500 group-hover:text-amber-300">
              {arabicIndex(index + 1)}
            </span>
          </div>
        )}
        <h3 className="font-display text-[1.2rem] font-semibold leading-snug text-ink-800">{program.title}</h3>
        <p className="mt-3 flex-1 text-[0.95rem] leading-[1.9] text-ink-400">{program.description}</p>
        <span
          aria-hidden
          className="mt-7 block h-[2px] w-8 origin-right rounded-full bg-raspberry-200 transition-all duration-500 group-hover:w-16 group-hover:bg-raspberry-500"
        />
      </article>
    </Reveal>
  )
}

export default function Programs() {
  const programsContent = siteContentService.getPrograms()
  return (
    <section id="programs" className="relative scroll-mt-20 bg-cream-100 py-24 sm:py-32" aria-labelledby="programs-heading">
      <Container>
        <SectionHeader
          id="programs-heading"
          eyebrow="برامجنا التعليمية"
          title={programsContent.title}
          description={programsContent.description}
          align="split"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {programsContent.programs.map((program, i) => (
            <ProgramCard key={program.id} program={program} index={i} />
          ))}
        </div>
      </Container>
    </section>
  )
}
