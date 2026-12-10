// Client-side analytics helpers shared by Vercel Web Analytics and Google Analytics 4.
// Everything here is best-effort: a blocked script or disabled storage never breaks the page.
import { track } from '@vercel/analytics'

type Value = string | number | boolean | null
type Props = Record<string, Value>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Send one event to both tools. Vercel Pro keeps at most 2 custom properties per
 * event, so the first two keys of `props` are the ones that matter there; GA4
 * receives all of them.
 */
export function trackEvent(name: string, props: Props = {}) {
  try {
    track(name, Object.fromEntries(Object.entries(props).slice(0, 2)))
  } catch {}
  try {
    window.gtag?.('event', name.toLowerCase().replace(/\s+/g, '_'), props)
  } catch {}
}

// ── First touch: which page a visitor first arrived on, and from where ──
// Kept for 30 days in this browser only, so an enquiry sent days after reading a
// blog post is still credited to that post.

export type FirstTouch = {
  landing_page: string
  referrer: string
  utm: string
  at: string
}

const KEY = 'edt_first_touch'
const TTL_MS = 30 * 24 * 60 * 60 * 1000

export function readFirstTouch(): FirstTouch | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const v = JSON.parse(raw) as FirstTouch
    if (!v?.at || Date.now() - Date.parse(v.at) > TTL_MS) return null
    return v
  } catch {
    return null
  }
}

export function recordFirstTouch() {
  if (readFirstTouch()) return
  try {
    const url = new URL(window.location.href)
    if (url.pathname.startsWith('/admin')) return
    let referrer = 'direct'
    if (document.referrer) {
      const r = new URL(document.referrer)
      referrer = r.host === url.host ? 'internal' : r.host.replace(/^www\./, '')
    }
    const utm = ['utm_source', 'utm_medium', 'utm_campaign']
      .map((k) => url.searchParams.get(k))
      .filter(Boolean)
      .join(' / ')
    const v: FirstTouch = { landing_page: url.pathname, referrer, utm, at: new Date().toISOString() }
    localStorage.setItem(KEY, JSON.stringify(v))
  } catch {}
}
