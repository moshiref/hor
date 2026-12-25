import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'react'

type Props = HTMLAttributes<HTMLDivElement> & {
  size?: 'default' | 'narrow' | 'wide'
}

/**
 * Container — consistent max-width + horizontal gutters across every section.
 */
export function Container({ size = 'default', className, children, ...props }: Props) {
  const sizes = {
    default: 'max-w-[1200px]',
    narrow: 'max-w-4xl',
    wide: 'max-w-[1320px]',
  }

  return (
    <div className={cn('mx-auto w-full px-5 sm:px-8 lg:px-10', sizes[size], className)} {...props}>
      {children}
    </div>
  )
}
