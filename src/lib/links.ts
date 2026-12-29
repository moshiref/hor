/**
 * Registration now lives on its own pages. Links saved in the CMS (or old
 * bookmarks) may still point at the former on-page anchors — map them here so
 * every link in the site resolves to the right place.
 */
export const ROUTES = {
  home: '/',
  registration: '/registration',
  staffRegistration: '/staff-registration',
} as const

const ANCHOR_TO_ROUTE: Record<string, string> = {
  '#registration': ROUTES.registration,
  '#requirements': `${ROUTES.registration}#requirements`,
  '#staff-registration': ROUTES.staffRegistration,
}

export function resolveHref(href: string): string {
  return ANCHOR_TO_ROUTE[href] ?? href
}

export function isExternalHref(href: string): boolean {
  return /^(https?:|mailto:|tel:|sms:|whatsapp:)/i.test(href)
}
