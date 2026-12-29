import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { siteContentService } from '@/services/site.service'
import { SiteLink } from '@/components/ui/SiteLink'
import { cn } from '@/lib/utils'

/**
 * MobileCTA — on small screens, keeps "register your child" one tap away.
 * Appears once the hero has scrolled away; leaves room for the WhatsApp button.
 */
export default function MobileCTA() {
  const cta = siteContentService.getHero().primaryCta
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { rootMargin: '-40% 0px 0px 0px' })
    io.observe(hero)
    return () => io.disconnect()
  }, [])

  return (
    <div
      className={cn(
        'pointer-events-none fixed bottom-5 left-4 right-[5.5rem] z-[55] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden',
        pastHero ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
      )}
      aria-hidden={!pastHero}
    >
      <SiteLink
        href={cta.href}
        tabIndex={pastHero ? 0 : -1}
        className="pointer-events-auto flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-raspberry-500 px-6 text-[0.95rem] font-semibold text-white shadow-[0_16px_32px_-12px_rgba(200,21,110,0.6)] ring-4 ring-white/80 transition-colors active:bg-raspberry-600"
      >
        {cta.label}
        <ArrowLeft size={18} aria-hidden />
      </SiteLink>
    </div>
  )
}
