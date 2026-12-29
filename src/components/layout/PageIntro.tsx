import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'

/** Breadcrumb strip at the top of an inner page — clears the fixed navbar. */
export default function PageIntro({ current, tone = 'cream' }: { current: string; tone?: 'cream' | 'white' }) {
  return (
    <div className={`relative pt-28 sm:pt-32 ${tone === 'white' ? 'bg-white' : 'bg-cream-100'}`}>
      <Container>
        <nav aria-label="مسار التنقل" className="enter" style={{ '--d': '60ms' } as React.CSSProperties}>
          <ol className="flex items-center gap-1.5 text-sm text-ink-400">
            <li>
              <Link to="/" className="link-underline transition-colors hover:text-ink-800">
                الرئيسية
              </Link>
            </li>
            <li aria-hidden>
              <ChevronLeft size={14} />
            </li>
            <li aria-current="page" className="font-semibold text-ink-700">
              {current}
            </li>
          </ol>
        </nav>
      </Container>
    </div>
  )
}
