import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

// Never crawlable, for any bot. A crawler that matches a named group below
// ignores the '*' group, so every group repeats these.
// NOTE: /d/ is intentionally NOT blocked. Deck pages must stay crawlable so
// Google sees their `X-Robots-Tag: noindex` header and keeps them out of
// search. Blocking them would let bare URLs slip in.
// /_next/ is not blocked either: crawlers need its CSS and JS to render pages.
const PRIVATE_PATHS = ['/admin/', '/api/', '/private/']

// Search and AI crawlers we explicitly welcome, so the site can be indexed and cited.
const NAMED_BOTS = [
  // Search engines
  'Googlebot',
  'Bingbot',
  'DuckDuckBot',
  'Slurp',
  'Applebot',
  // OpenAI (ChatGPT search, browsing, training)
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  // Anthropic (Claude)
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Claude-Web',
  'anthropic-ai',
  // Perplexity
  'PerplexityBot',
  'Perplexity-User',
  // Google AI (Gemini), Apple AI
  'Google-Extended',
  'Applebot-Extended',
  // Meta AI
  'meta-externalagent',
  'meta-externalfetcher',
  'FacebookBot',
  // Others
  'CCBot',
  'cohere-ai',
  'Bytespider',
  'Amazonbot',
  'YouBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE_PATHS },
      { userAgent: NAMED_BOTS, allow: '/', disallow: PRIVATE_PATHS },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
