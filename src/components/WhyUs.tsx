import { Check } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal } from '@/components/effects/Reveal'
import { siteContentService } from '@/services/site.service'

export default function WhyUs() {
  const whyUsContent = siteContentService.getWhyUs()
  return (
    <section
      id="why-us"
      data-spotlight
      className="relative scroll-mt-20 overflow-hidden bg-teal-900 py-24 text-white sm:py-32"
      aria-labelledby="whyus-heading"
    >
      <div aria-hidden className="pattern-khatim pointer-events-none absolute inset-0 opacity-[0.035]" />
      <div aria-hidden className="spotlight-layer" />
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-teal-500/20 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full bg-raspberry-500/15 blur-[120px]" />

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeader
                id="whyus-heading"
                eyebrow="مزايانا"
                title={whyUsContent.title}
                description={whyUsContent.description}
                align="start"
                tone="dark"
              />
            </div>
          </div>

          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {whyUsContent.features.map((feature, i) => (
              <li key={feature.id}>
                <Reveal delay={(i % 2) * 90} className="group flex h-full items-start gap-4 border-t border-white/10 py-7">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-300/10 text-amber-300 ring-1 ring-inset ring-amber-300/25 transition-colors duration-500 group-hover:bg-amber-300 group-hover:text-teal-900">
                    <Check size={17} strokeWidth={2.25} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.1rem] font-semibold text-white">{feature.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-[1.85] text-white/65">{feature.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
