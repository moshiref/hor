import { Container } from '@/components/ui/Container'
import { getSiteConfig } from '@/lib/siteStore'
import { siteContentService } from '@/services/site.service'
import { useImageUrl } from '@/hooks/useImageUrl'
import { SiteLink } from '@/components/ui/SiteLink'

export default function Footer() {
  const siteConfig = getSiteConfig()
  const footer = siteContentService.getFooter()
  const logoUrl = useImageUrl(siteConfig.logoMark) ?? siteConfig.logoMark
  const year = new Date().getFullYear()
  const visibleLinks = footer.links.filter((l) => l.isVisible !== false).sort((a, b) => a.order - b.order)

  return (
    <footer data-spotlight className="relative overflow-hidden bg-teal-950 text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        تذييل الموقع
      </h2>
      <div aria-hidden className="pattern-khatim pointer-events-none absolute inset-0 opacity-[0.025]" />
      <div aria-hidden className="spotlight-layer" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-amber-300/40 to-transparent" />

      <Container className="relative">
        <div className="grid gap-12 py-16 sm:grid-cols-2 sm:py-20 lg:grid-cols-[1.3fr_1fr_0.8fr] lg:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white">
                <img src={logoUrl} alt={`شعار ${siteConfig.name}`} className="h-10 w-auto" width={40} height={40} loading="lazy" />
              </span>
              <span className="font-display text-xl font-semibold leading-tight text-white">
                {siteConfig.shortName}
                <span className="mt-0.5 block text-xs font-normal text-white/55">{siteConfig.tagline}</span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-[1.95] text-white/65">{footer.description}</p>
          </div>

          {/* Links */}
          <nav aria-label="روابط التذييل">
            <h3 className="font-display text-sm font-semibold text-amber-200">روابط سريعة</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {visibleLinks.map((link) => (
                <li key={link.href}>
                  <SiteLink href={link.href} className="link-underline text-[0.95rem] text-white/70 hover:text-white">
                    {link.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-amber-200">تواصل</h3>
            <p className="mt-5">
              <bdi dir="ltr" className="font-display text-xl font-semibold tracking-wider text-white">
                {siteConfig.contact.phone ?? '0547893386'}
              </bdi>
            </p>
            <a
              href={siteConfig.social.whatsappChannel ?? 'https://wa.me/966547893386'}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-10 items-center rounded-full bg-white/10 px-5 text-sm font-semibold text-white ring-1 ring-inset ring-white/15 transition-colors duration-300 hover:bg-white hover:text-teal-900"
            >
              واتساب ←
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 py-7 text-center">
          <p className="text-xs text-white/50">© {year} {footer.copyright}</p>
        </div>
      </Container>
    </footer>
  )
}
