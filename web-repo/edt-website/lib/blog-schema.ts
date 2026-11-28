import { parse, type HTMLElement } from 'node-html-parser'
import { SITE_URL } from '@/lib/seo'
import { ORGANIZATION_ID, ORGANIZATION_LOGO } from '@/lib/schema'
import type { BlogPost } from '@/lib/types'

// Structured data for a blog post, built by the site from the post's metadata
// and its uploaded HTML. (Uploaded HTML never carries its own scripts.)

type SchemaPost = Pick<
  BlogPost,
  'slug' | 'title' | 'excerpt' | 'seo_description' | 'category' | 'published_at' | 'updated_at'
>

const YOUTUBE_EMBED = /^(?:https?:)?\/\/(?:www\.)?(?:youtube-nocookie\.com|youtube\.com)\/embed\/([\w-]{6,})/i

function clean(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

function articleBody(raw: string): HTMLElement {
  const root = parse(raw, { comment: false, blockTextElements: { script: false, style: false, noscript: false } })
  return root.querySelector('body') ?? root
}

// "Question" = the <summary>, "Answer" = the paragraph(s) after it.
export function extractFaqs(body: HTMLElement): { question: string; answer: string }[] {
  return body
    .querySelectorAll('.faq details')
    .map((details) => {
      const question = clean(details.querySelector('summary')?.text ?? '')
      const paragraphs = details.querySelectorAll('p')
      const answer = clean(
        paragraphs.length
          ? paragraphs.map((p) => p.text).join(' ')
          : details.childNodes.filter((n) => (n as HTMLElement).tagName !== 'SUMMARY').map((n) => n.text).join(' ')
      )
      return { question, answer }
    })
    .filter((faq) => faq.question && faq.answer)
}

export function extractYouTubeVideos(body: HTMLElement): { id: string; title: string; caption: string; embedUrl: string }[] {
  const seen = new Set<string>()
  const videos = []
  for (const iframe of body.querySelectorAll('iframe')) {
    const src = iframe.getAttribute('src') ?? ''
    const id = src.match(YOUTUBE_EMBED)?.[1]
    if (!id || seen.has(id)) continue
    seen.add(id)
    // Nearest figcaption: the one in the iframe's own <figure>, if any.
    let figure: HTMLElement | null = iframe.parentNode
    while (figure && figure.tagName !== 'FIGURE') figure = figure.parentNode
    videos.push({
      id,
      title: clean(iframe.getAttribute('title') ?? ''),
      caption: clean(figure?.querySelector('figcaption')?.text ?? ''),
      embedUrl: src.startsWith('//') ? `https:${src}` : src,
    })
  }
  return videos
}

function countWords(body: HTMLElement): number {
  return clean(body.text).split(' ').filter(Boolean).length
}

export function buildPostJsonLd(post: SchemaPost, raw: string, image: string | null) {
  const url = `${SITE_URL}/blog/${post.slug}`
  const description = post.seo_description || post.excerpt || undefined
  const body = articleBody(raw)
  const faqs = extractFaqs(body)
  const videos = extractYouTubeVideos(body)

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      url,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      headline: post.title,
      description,
      image: image ? [image] : undefined,
      datePublished: post.published_at,
      dateModified: post.updated_at,
      articleSection: post.category,
      inLanguage: 'en-MY',
      wordCount: countWords(body),
      author: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Experiential Design Team (EDT)', url: SITE_URL },
      publisher: {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: 'Experiential Design Team (EDT)',
        url: SITE_URL,
        logo: ORGANIZATION_LOGO,
      },
      ...(videos.length ? { video: videos.map((v) => ({ '@id': `${url}#video-${v.id}` })) } : {}),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ]

  if (faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url,
      inLanguage: 'en-MY',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    })
  }

  for (const video of videos) {
    graph.push({
      '@type': 'VideoObject',
      '@id': `${url}#video-${video.id}`,
      name: video.title || post.title,
      description: video.caption || video.title || description || post.title,
      thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
      embedUrl: video.embedUrl,
      // The post's publish date; the video's own upload date isn't in the HTML.
      uploadDate: post.published_at,
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}
