import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/effects/Reveal'
import { LiveDot, StarMark } from '@/components/ui/Motif'

type Props = {
  id: string
  eyebrow: ReactNode
  title: ReactNode
  description?: ReactNode
  /** center: stacked & centred · start: right-aligned (RTL) · split: title block + description side by side on desktop */
  align?: 'center' | 'start' | 'split'
  tone?: 'light' | 'dark'
  /** show a live “open now” dot instead of the star mark */
  live?: boolean
  className?: string
}

/**
 * SectionHeader — the one heading pattern used by every section:
 * small eyebrow with the star mark, a strong Alexandria title, calm supporting text.
 */
export function SectionHeader({ id, eyebrow, title, description, align = 'center', tone = 'light', live, className }: Props) {
  const dark = tone === 'dark'

  const eyebrowEl = (
    <p
      className={cn(
        'inline-flex items-center gap-2 text-[0.8125rem] font-semibold tracking-normal',
        dark ? 'text-amber-300' : 'text-raspberry-600',
      )}
    >
      {live ? <LiveDot /> : <StarMark className={dark ? 'text-amber-300' : 'text-amber-400'} />}
      {eyebrow}
    </p>
  )

  const titleEl = (
    <h2
      id={id}
      className={cn(
        'mt-4 font-display text-[1.95rem] font-semibold leading-[1.3] sm:text-[2.4rem] lg:text-[2.75rem]',
        dark ? 'text-white' : 'text-ink-800',
      )}
    >
      {title}
    </h2>
  )

  const descEl = description ? (
    <p className={cn('text-[1.0625rem] leading-[1.95] sm:text-lg', dark ? 'text-white/70' : 'text-ink-400')}>{description}</p>
  ) : null

  if (align === 'split') {
    return (
      <Reveal className={cn('grid items-end gap-5 text-center lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:text-right', className)}>
        <div>
          {eyebrowEl}
          {titleEl}
        </div>
        {descEl && <div className="mx-auto max-w-xl lg:mx-0 lg:pb-2">{descEl}</div>}
      </Reveal>
    )
  }

  return (
    <Reveal className={cn(align === 'center' ? 'mx-auto max-w-2xl text-center' : 'mx-auto max-w-xl text-center lg:mx-0 lg:text-right', className)}>
      {eyebrowEl}
      {titleEl}
      {descEl && <div className="mt-5">{descEl}</div>}
    </Reveal>
  )
}
