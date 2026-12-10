'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

// Measures how far readers get through an article and which links they follow
// from it. Renders nothing.
const MILESTONES = [50, 100] as const

function linkTarget(href: string): string | null {
  if (/^(mailto:|tel:)/i.test(href)) return href.split(':')[0].toLowerCase()
  try {
    const u = new URL(href, window.location.href)
    if (/(^|\.)wa\.me$|whatsapp\.com$/.test(u.host)) return 'whatsapp'
    if (u.host !== window.location.host) return null
    const p = u.pathname
    if (/^\/(contact|services|products|work|industries|blog)(\/|$)/.test(p)) return p
    return null
  } catch {
    return null
  }
}

export default function BlogPostTracker({ slug, category }: { slug: string; category: string | null }) {
  useEffect(() => {
    const article = document.querySelector('article')
    if (!article) return
    const post = `/blog/${slug}`
    const sent = new Set<number>()
    let frame = 0

    const check = () => {
      frame = 0
      const rect = article.getBoundingClientRect()
      const height = rect.height || 1
      const seen = Math.min(100, ((window.innerHeight - rect.top) / height) * 100)
      for (const m of MILESTONES) {
        if (seen >= m && !sent.has(m)) {
          sent.add(m)
          trackEvent(m === 100 ? 'Blog Finished' : 'Blog Half Read', { post, category })
        }
      }
      if (sent.size === MILESTONES.length) window.removeEventListener('scroll', onScroll)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]')
      if (!a) return
      // Only links in the article itself or the CTA sections below it, not the site nav/footer.
      if (a.closest('header, nav, footer')) return
      const target = linkTarget(a.getAttribute('href') || '')
      if (target && target !== post) trackEvent('Blog Link Click', { post, target })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('click', onClick)
    check()
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', onClick)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [slug, category])

  return null
}
