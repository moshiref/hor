import { cn } from '@/lib/utils'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { SiteLink } from '@/components/ui/SiteLink'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'light'
type ButtonSize = 'sm' | 'md' | 'lg'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

const base =
  'group/btn relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-[background-color,color,box-shadow,transform,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-raspberry-500 text-white shadow-[0_1px_0_rgba(255,255,255,0.18)_inset,0_10px_24px_-10px_rgba(200,21,110,0.55)] hover:bg-raspberry-600 hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(255,255,255,0.18)_inset,0_16px_32px_-12px_rgba(200,21,110,0.6)] focus-visible:outline-raspberry-500',
  secondary:
    'bg-white/70 text-ink-800 ring-1 ring-inset ring-ink-200 backdrop-blur hover:bg-white hover:ring-ink-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-ink-700',
  ghost: 'text-ink-600 hover:bg-ink-50 hover:text-raspberry-600 focus-visible:outline-raspberry-500',
  light: 'bg-white text-ink-800 hover:-translate-y-0.5 hover:bg-cream-50 hover:shadow-lg focus-visible:outline-white',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-7 text-[0.95rem]',
  lg: 'h-14 px-8 text-base',
}

/**
 * Design System Button — single source for all CTAs.
 * Loading state prevents double submit (forms).
 */
export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  ...props
}: Props) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
          جارٍ الإرسال...
        </span>
      ) : (
        <>
          {leftIcon}
          {children}
          {rightIcon}
        </>
      )}
    </button>
  )
}

/**
 * Link styled as button — same visual system, semantic <a>.
 * Routes through SiteLink, so page links and section links both work.
 */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  href = '#',
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}) {
  return (
    <SiteLink href={href} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </SiteLink>
  )
}
