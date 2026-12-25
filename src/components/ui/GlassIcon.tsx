import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'react'

type Props = HTMLAttributes<HTMLSpanElement> & {
  variant?: 'raspberry' | 'teal' | 'amber' | 'ink'
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Icon tile — soft tinted square with a hairline ring.
 * (Kept under its original name so existing imports still work.)
 */
export function GlassIcon({ variant = 'teal', size = 'md', className, children, ...props }: Props) {
  const variants: Record<string, string> = {
    raspberry: 'bg-raspberry-50 text-raspberry-600 ring-raspberry-100',
    teal: 'bg-teal-50 text-teal-600 ring-teal-100',
    amber: 'bg-amber-50 text-amber-700 ring-amber-100',
    ink: 'bg-ink-50 text-ink-700 ring-ink-100',
  }

  const sizes: Record<string, string> = {
    sm: 'h-10 w-10 rounded-xl',
    md: 'h-12 w-12 rounded-2xl',
    lg: 'h-14 w-14 rounded-2xl',
  }

  return (
    <span
      className={cn(
        'relative flex shrink-0 items-center justify-center ring-1 ring-inset',
        'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
