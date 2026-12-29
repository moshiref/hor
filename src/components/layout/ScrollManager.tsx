import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { resolveHref } from '@/lib/links'

/**
 * On every navigation: redirect old form anchors to their pages, land on the #section in the URL if there is one
 * (waiting briefly for it to render), otherwise start at the top of the page.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    // old links to the former on-page forms (/#registration) → their own pages
    if (pathname === '/' && hash && resolveHref(hash) !== hash) {
      navigate(resolveHref(hash), { replace: true })
      return
    }
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    let tries = 0
    let timer: number | undefined
    const seek = () => {
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else if (tries++ < 20) timer = window.setTimeout(seek, 50)
    }
    seek()
    return () => window.clearTimeout(timer)
  }, [pathname, hash, navigate])

  return null
}
