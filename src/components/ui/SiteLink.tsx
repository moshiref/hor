import type { AnchorHTMLAttributes } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { isExternalHref, resolveHref } from '@/lib/links'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

/**
 * SiteLink — one link for the whole site.
 * - external (http, tel, mailto…) → plain <a>
 * - a home-page section (#about) → smooth scroll when on the home page,
 *   otherwise navigates home and lands on that section
 * - a page (/registration) → client-side navigation
 */
export function SiteLink({ href, onClick, children, ...props }: Props) {
  const { pathname } = useLocation()
  const to = resolveHref(href)

  if (isExternalHref(to)) {
    return (
      <a href={to} onClick={onClick} {...props}>
        {children}
      </a>
    )
  }

  if (to.startsWith('#')) {
    if (pathname === '/') {
      return (
        <a
          href={to}
          onClick={(e) => {
            onClick?.(e)
            const target = document.querySelector(to)
            if (target) {
              e.preventDefault()
              target.scrollIntoView({ behavior: 'smooth', block: 'start' })
              history.replaceState(null, '', to)
            }
          }}
          {...props}
        >
          {children}
        </a>
      )
    }
    return (
      <Link to={`/${to}`} onClick={onClick} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <Link to={to} onClick={onClick} {...props}>
      {children}
    </Link>
  )
}
