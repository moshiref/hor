import { MessageCircle, Phone } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal } from '@/components/effects/Reveal'
import { getSiteConfig } from '@/lib/siteStore'
import { siteContentService } from '@/services/site.service'

export default function Contact() {
  const siteConfig = getSiteConfig()
  const contactSection = siteContentService.getContact()
  const rawPhone = siteConfig.contact.phone ?? '0547893386'
  const displayPhone = rawPhone

  return (
    <section id="contact" className="relative scroll-mt-20 bg-cream-100 py-24 sm:py-32" aria-labelledby="contact-heading">
      <Container>
        <SectionHeader id="contact-heading" eyebrow="تواصل معنا" title={contactSection.title} description={contactSection.description} />

        <Reveal delay={120}>
          <div className="mx-auto mt-14 grid max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-inset ring-ink-100/80 md:grid-cols-[0.95fr_1.05fr] lg:mt-16">
            {/* Phone panel */}
            <div data-spotlight className="relative overflow-hidden bg-teal-900 p-8 text-center text-white sm:p-10 md:text-right">
              <div aria-hidden className="pattern-khatim absolute inset-0 opacity-[0.05]" />
              <div aria-hidden className="spotlight-layer" />
              <div aria-hidden className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-teal-400/20 blur-3xl" />
              <div className="relative flex h-full flex-col items-center justify-center md:items-start">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-amber-300 ring-1 ring-inset ring-white/15">
                  <Phone size={20} aria-hidden />
                </span>
                <p className="mt-8 text-sm font-medium text-white/60">{contactSection.phoneLabel}</p>
                {/* bdi + dir ltr prevents RTL mirroring of numbers */}
                <bdi dir="ltr" className="mt-2 block font-display text-[2rem] font-semibold tracking-wider text-white sm:text-[2.25rem]">
                  {displayPhone}
                </bdi>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col justify-center gap-3 p-8 sm:p-10">
              <a
                href={siteConfig.social.whatsappChannel ?? 'https://wa.me/966547893386'}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
                className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#1FAF55] px-8 text-base font-semibold text-white shadow-[0_14px_28px_-14px_rgba(31,175,85,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1A9A4A] focus-visible:outline-[#1FAF55]"
              >
                <MessageCircle size={20} aria-hidden />
                {contactSection.whatsappButtonLabel}
              </a>
              <a
                href={`tel:+${(siteConfig.contact.phone ?? '0547893386').replace(/^0/, '966')}`}
                className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-white px-8 text-base font-semibold text-ink-800 ring-1 ring-inset ring-ink-200 transition-all duration-300 hover:-translate-y-0.5 hover:ring-ink-300 hover:shadow-md focus-visible:outline-ink-700"
              >
                <Phone size={18} aria-hidden />
                {contactSection.callButtonLabel}
              </a>
              <p className="mt-4 text-center text-xs leading-relaxed text-ink-400">
                يتم فتح واتساب مباشرة على الرقم الموحد. لا يتم جمع أي بيانات عبر هذه الروابط.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
