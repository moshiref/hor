import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { siteContentService } from '@/services/site.service'
import { cn } from '@/lib/utils'

/**
 * MobileCTA — on small screens, keeps the main action one tap away.
 * Shows after the hero, hides while either registration form is on screen
 * (no point pointing at a form you're already filling). Leaves room for the
 * WhatsApp button on the right.
 */
export default function MobileCTA() {
  const cta = siteContentService.getHero().primaryCta
  const [pastHero, setPastHero] = useState(false)
  const [formInView, setFormInView] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    const forms = ['registration', 'staff-registration']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    const visibleForms = new Set<Element>()

    const heroIo = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { rootMargin: '-40% 0px 0px 0px' })
    if (hero) heroIo.observe(hero)
    const formIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visibleForms.add(e.target) : visibleForms.delete(e.target)))
      setFormInView(visibleForms.size > 0)
    })
    forms.forEach((f) => formIo.observe(f))
    return () => {
      heroIo.disconnect()
      formIo.disconnect()
    }
  }, [])

  const show = pastHero && !formInView

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = cta.href.startsWith('#') ? document.querySelector(cta.href) : null
    if (target) {
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div
      className={cn(
        'pointer-events-none fixed bottom-5 left-4 right-[5.5rem] z-[55] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden',
        show ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
      )}
      aria-hidden={!show}
    >
      <a
        href={cta.href}
        onClick={onClick}
        tabIndex={show ? 0 : -1}
        className="pointer-events-auto flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-raspberry-500 px-6 text-[0.95rem] font-semibold text-white shadow-[0_16px_32px_-12px_rgba(200,21,110,0.6)] ring-4 ring-white/80 transition-colors active:bg-raspberry-600"
      >
        {cta.label}
        <ArrowLeft size={18} aria-hidden />
      </a>
    </div>
  )
}
