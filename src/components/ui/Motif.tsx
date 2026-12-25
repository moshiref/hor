import { cn } from '@/lib/utils'

/** Eight-point star (khatim) — the small brand mark used beside eyebrows. */
export function StarMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn('h-3.5 w-3.5 shrink-0', className)} fill="currentColor">
      <path d="M12 1.5l2.6 4.2 4.8-1.1-1.1 4.8L22.5 12l-4.2 2.6 1.1 4.8-4.8-1.1L12 22.5l-2.6-4.2-4.8 1.1 1.1-4.8L1.5 12l4.2-2.6-1.1-4.8 4.8 1.1z" />
    </svg>
  )
}

/** Live status dot — for “open now” states. */
export function LiveDot({ tone = 'emerald', className }: { tone?: 'emerald' | 'teal' | 'raspberry'; className?: string }) {
  const tones = {
    emerald: 'bg-emerald-500',
    teal: 'bg-teal-500',
    raspberry: 'bg-raspberry-500',
  }
  return (
    <span className={cn('relative flex h-2 w-2 shrink-0', className)} aria-hidden>
      <span className={cn('absolute inline-flex h-full w-full animate-ping rounded-full opacity-60', tones[tone])} />
      <span className={cn('relative inline-flex h-2 w-2 rounded-full', tones[tone])} />
    </span>
  )
}
