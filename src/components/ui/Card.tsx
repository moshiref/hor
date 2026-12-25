import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'react'

type Props = HTMLAttributes<HTMLDivElement> & {
  padding?: 'sm' | 'md' | 'lg'
  hover?: boolean
}

/**
 * Card — quiet white surface with a hairline ring. Hover: soft lift.
 */
export function Card({ padding = 'md', hover = false, className, children, ...props }: Props) {
  const paddings = {
    sm: 'p-5',
    md: 'p-6',
    lg: 'p-7 sm:p-8',
  }

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100/80',
        'transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        paddings[padding],
        hover && 'hover:-translate-y-1 hover:shadow-lift',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardIcon({ className, children, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-600', className)}
      {...props}
    >
      {children}
    </span>
  )
}
