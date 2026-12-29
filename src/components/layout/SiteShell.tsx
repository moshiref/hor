import type { ReactNode } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import { Interactive3D } from '@/components/effects/Interactive3D'
import { StarField } from '@/components/effects/StarField'
import { ScrollProgress } from '@/components/effects/ScrollProgress'

/** Shared frame for every public page: effects, navbar, footer, WhatsApp. */
export default function SiteShell({ children, extra }: { children: ReactNode; extra?: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-clip bg-cream-100">
      <Interactive3D />
      <StarField />
      <ScrollProgress />
      <Navbar />
      <main className="relative">{children}</main>
      <Footer />
      {extra}
      <WhatsAppFloat />
    </div>
  )
}
