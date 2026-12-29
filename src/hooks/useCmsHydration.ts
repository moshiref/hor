import { useEffect, useState } from 'react'
import { hydrateCmsFromSupabase } from '@/lib/siteStore'

/**
 * Pulls the latest CMS content once per page, then re-renders the page so
 * every section reads the fresh values. Works on any page a visitor lands on.
 */
export function useCmsHydration() {
  const [version, setVersion] = useState(0)
  useEffect(() => {
    let alive = true
    hydrateCmsFromSupabase().then(() => alive && setVersion((v) => v + 1))
    return () => {
      alive = false
    }
  }, [])
  return version
}
