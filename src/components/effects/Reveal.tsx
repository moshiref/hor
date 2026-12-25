import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'react'

type Props = HTMLAttributes<HTMLDivElement> & {
  delay?: number
  stagger?: number
}

/**
 * Reveal — gentle fade + rise when the element enters the viewport.
 * Shown immediately when prefers-reduced-motion is set (see useReveal / index.css).
 */
export function Reveal({ delay = 0, stagger = 0, className, children, style, ...props }: Props) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn('reveal', visible && 'is-visible', className)}
      style={{ transitionDelay: `${delay + stagger}ms`, ...style }}
      {...props}
    >
      {children}
    </div>
  )
}

export function RevealGroup({
  className,
  children,
  staggerStep = 90,
  baseDelay = 0,
}: {
  className?: string
  children: React.ReactNode[]
  staggerStep?: number
  baseDelay?: number
}) {
  return (
    <>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <Reveal key={i} delay={baseDelay + i * staggerStep} className={className}>
              {child}
            </Reveal>
          ))
        : children}
    </>
  )
}
