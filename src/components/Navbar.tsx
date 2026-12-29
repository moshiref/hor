import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrolled } from '@/hooks/useScrolled'
import { useScrollLock } from '@/hooks/useScrollLock'
import { getSiteConfig } from '@/lib/siteStore'
import { siteContentService } from '@/services/site.service'
import { useImageUrl } from '@/hooks/useImageUrl'
import { Container } from '@/components/ui/Container'
import { LiveDot } from '@/components/ui/Motif'
import { cn } from '@/lib/utils'
import { SiteLink } from '@/components/ui/SiteLink'
import { ROUTES, resolveHref } from '@/lib/links'
import { useLocation } from 'react-router-dom'

const STAFF_HREF = ROUTES.staffRegistration
const STAFF_LABEL = 'التقديم كعاملة رعاية طفولة'

/** Highlights the nav link whose section is currently in view. */
function useActiveSection(hrefs: string[]) {
  const [active, setActive] = useState<string | null>(null)
  const key = hrefs.join('|')

  useEffect(() => {
    const targets = key
      .split('|')
      .filter((h) => h.startsWith('#') && h.length > 1)
      .map((h) => document.querySelector<HTMLElement>(h))
      .filter((el): el is HTMLElement => !!el)
    if (targets.length === 0) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [key])

  return active
}

export default function Navbar() {
  const siteConfig = getSiteConfig()
  const logoUrl = useImageUrl(siteConfig.logoMark) ?? siteConfig.logoMark
  const [isOpen, setIsOpen] = useState(false)
  const isScrolled = useScrolled(8)

  useScrollLock(isOpen)

  const closeMenu = () => setIsOpen(false)

  const navigation = siteContentService.getNavigation()
  const header = siteContentService.getHeader()
  const visibleLinks = navigation.filter((l) => l.isVisible !== false).sort((a, b) => a.order - b.order)
  const { pathname } = useLocation()
  const spied = useActiveSection(pathname === '/' ? visibleLinks.map((l) => l.href) : [])
  // a link is current when its section is in view (home) or its page is open
  const isCurrent = (href: string) => {
    const to = resolveHref(href)
    return to.startsWith('/') ? to === pathname : pathname === '/' && spied === href
  }

  const solid = isScrolled || isOpen

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500',
        solid
          ? 'border-b border-ink-100/80 bg-cream-50/85 shadow-[0_10px_30px_-18px_rgba(27,33,53,0.18)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <Container>
        <nav aria-label="التنقل الرئيسي" className="flex h-[4.5rem] items-center justify-between gap-4 lg:h-[5rem]">
          <SiteLink
            href="#hero"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-offset-4"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white ring-1 ring-ink-100 transition-transform duration-500 group-hover:scale-105 sm:h-12 sm:w-12">
              <img src={logoUrl} alt={`شعار ${siteConfig.name}`} className="h-8 w-auto sm:h-9" width={36} height={36} />
            </span>
            <span className="font-display text-[1.05rem] font-semibold leading-tight text-ink-800 sm:text-lg">
              {siteConfig.shortName}
              <span className="block text-[0.7rem] font-normal text-ink-400">{siteConfig.tagline}</span>
            </span>
          </SiteLink>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {visibleLinks.map((link) => {
              const isActive = isCurrent(link.href)
              return (
                <li key={link.href}>
                  <SiteLink
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative block rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors duration-200',
                      isActive ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900',
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={cn(
                        'absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-raspberry-500 transition-all duration-300',
                        isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                      )}
                    />
                  </SiteLink>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 md:flex">
              {header.isVisible && (
                <SiteLink
                  href={header.ctaHref}
                  onClick={closeMenu}
                  className="hidden h-10 shrink-0 items-center rounded-full px-5 text-sm font-semibold text-ink-700 ring-1 ring-inset ring-ink-200 transition-all duration-300 hover:bg-white hover:ring-ink-300 xl:inline-flex"
                >
                  {header.ctaLabel}
                </SiteLink>
              )}

              <SiteLink
                href={STAFF_HREF}
                onClick={closeMenu}
                className="inline-flex h-10 shrink-0 items-center gap-2.5 rounded-full bg-ink-800 px-5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-raspberry-500 hover:shadow-[0_12px_24px_-12px_rgba(200,21,110,0.6)]"
              >
                <LiveDot />
                {STAFF_LABEL}
              </SiteLink>
            </div>

            {/* Menu toggle — shown until the full link bar fits */}
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-800 ring-1 ring-inset ring-ink-200 transition-colors hover:bg-white lg:hidden"
            >
              {isOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={cn(
          'grid overflow-hidden transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overflow-x-hidden" inert={!isOpen}>
          <Container>
            <ul className="flex flex-col py-3">
              {visibleLinks.map((link, i) => (
                <li
                  key={link.href}
                  className={cn(
                    'border-b border-ink-100/80 transition-all duration-500',
                    isOpen ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0',
                  )}
                  style={{ transitionDelay: isOpen ? `${80 + i * 40}ms` : '0ms' }}
                >
                  <SiteLink
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isCurrent(link.href) ? 'location' : undefined}
                    className="flex items-center justify-between py-4 font-display text-lg font-medium text-ink-800 transition-colors hover:text-raspberry-600"
                  >
                    {link.label}
                    <span aria-hidden className={cn('h-1.5 w-1.5 rounded-full', isCurrent(link.href) ? 'bg-raspberry-500' : 'bg-transparent')} />
                  </SiteLink>
                </li>
              ))}
              <li className="pt-5">
                <SiteLink
                  href={STAFF_HREF}
                  onClick={closeMenu}
                  className="flex h-13 items-center justify-center gap-2.5 rounded-full bg-raspberry-500 px-5 py-3.5 text-center text-[0.95rem] font-semibold text-white"
                >
                  <LiveDot />
                  {STAFF_LABEL} — مفتوح الآن
                </SiteLink>
              </li>
              {header.isVisible && (
                <li className="pb-5 pt-2.5">
                  <SiteLink
                    href={header.ctaHref}
                    onClick={closeMenu}
                    className="block rounded-full bg-white px-5 py-3.5 text-center text-[0.95rem] font-semibold text-ink-800 ring-1 ring-inset ring-ink-200 transition-colors hover:bg-cream-50"
                  >
                    {header.ctaLabel}
                  </SiteLink>
                </li>
              )}
            </ul>
          </Container>
        </div>
      </div>
    </header>
  )
}
