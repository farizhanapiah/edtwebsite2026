'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Analytics } from '@vercel/analytics/next'
import { GoogleAnalytics } from '@next/third-parties/google'
import { recordFirstTouch } from '@/lib/analytics'

// Vercel Web Analytics always; GA4 only when NEXT_PUBLIC_GA_ID is set (e.g. G-XXXXXXX).
// Admin pages are never tracked.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export default function SiteAnalytics() {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin') ?? false

  useEffect(() => {
    if (!isAdmin) recordFirstTouch()
  }, [isAdmin])

  return (
    <>
      <Analytics beforeSend={(e) => (new URL(e.url).pathname.startsWith('/admin') ? null : e)} />
      {GA_ID && !isAdmin && <GoogleAnalytics gaId={GA_ID} />}
    </>
  )
}
