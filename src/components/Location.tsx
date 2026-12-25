import { MapPin, Navigation } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal } from '@/components/effects/Reveal'
import { getSiteConfig } from '@/lib/siteStore'
import { siteContentService } from '@/services/site.service'

export default function Location() {
  const siteConfig = getSiteConfig()
  const locSection = siteContentService.getLocationSection()
  const mapsUrl = siteConfig.location.googleMapsUrl ?? 'https://maps.google.com/?q=21.399221,39.302299'
  const lat = siteConfig.location.lat ?? 21.399221
  const lng = siteConfig.location.lng ?? 39.302299

  const embedSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`

  return (
    <section id="location" className="relative scroll-mt-20 bg-white py-24 sm:py-32" aria-labelledby="location-heading">
      <Container>
        <SectionHeader id="location-heading" eyebrow="موقعنا" title={locSection.title} description={locSection.helperText} />

        <Reveal delay={100}>
          <div className="relative mt-14 rounded-[2rem] bg-cream-100 p-2 ring-1 ring-inset ring-cream-300 sm:p-3 lg:mt-16">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-ink-50 sm:aspect-[16/9]">
              <iframe
                title="خريطة موقع مركز حور العين"
                src={embedSrc}
                className="absolute inset-0 h-full w-full border-0 grayscale-[35%] transition-[filter] duration-700 hover:grayscale-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Directions card — floats over the map on larger screens */}
            <div className="mt-2 flex items-center gap-3 rounded-[1.5rem] bg-white p-3 sm:absolute sm:bottom-8 sm:right-8 sm:mt-0 sm:rounded-full sm:p-2 sm:ps-2 sm:shadow-[0_24px_48px_-24px_rgba(27,33,53,0.45)]">
              <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-raspberry-50 text-raspberry-600 ring-1 ring-inset ring-raspberry-100">
                <MapPin size={20} aria-hidden />
              </span>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink-800 px-6 text-[0.95rem] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink-900 hover:shadow-lg sm:flex-none"
              >
                <Navigation size={17} aria-hidden className="transition-transform duration-300 group-hover/btn:rotate-12" />
                {locSection.buttonLabel}
              </a>
            </div>
          </div>
        </Reveal>

        <p className="mt-5 text-center text-xs text-ink-300">
          يمكن تحديث رابط الخريطة الدقيق لاحقًا من لوحة التحكم دون تعديل الكود.
        </p>
      </Container>
    </section>
  )
}
