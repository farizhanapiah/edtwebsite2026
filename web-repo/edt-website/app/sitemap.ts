import type { MetadataRoute } from 'next'
import { getLivePosts } from '@/lib/blog'
import { SITE_URL } from '@/lib/seo'
import { WORK_UPDATED } from '@/lib/work'


export const revalidate = 3600

// Dynamic: blog posts appear (or drop out) without a redeploy. Refreshed hourly
// and immediately whenever a post is saved or deleted in /admin/blog.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }> = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },

    // Top-level
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/work', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/products', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/industries', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/partners', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/blog', priority: 0.6, changeFrequency: 'weekly' },
    { path: '/careers', priority: 0.7, changeFrequency: 'monthly' },

    // Case studies
    { path: '/work/u-mobile-terbang', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/work/familymart-oden-rush', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/work/jd-sports-hit-the-beat', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/work/ijm-road-safety-vr', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/work/metahrise', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/work/arfestkl', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/work/ikat', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/work/airasia-founders-gallery', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/work/cheritar-think-city', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/work/new-balance-grey-day', priority: 0.8, changeFrequency: 'monthly' },

    // Services
    { path: '/services/ar-vr-mr-development', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/services/ai-avatars-holograms', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/services/virtual-production', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/services/interactive-installations', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/services/projection-mapping', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/services/immersive-events', priority: 0.7, changeFrequency: 'monthly' },

    // Products
    { path: '/products/riaReality', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/products/hoomans-ai', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/products/mimpilab', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/products/cheritar', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/products/wayangmind', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/products/arvena', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/products/kitario', priority: 0.7, changeFrequency: 'monthly' },

    // Industries
    { path: '/industries/corporate-events', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/industries/education', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/industries/government', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/industries/healthcare-wellness', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/industries/retail-malls', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/industries/tourism-heritage', priority: 0.6, changeFrequency: 'monthly' },
  ]

  // Live blog posts from /admin/blog. Never let a DB hiccup break the sitemap.
  const posts = await getLivePosts().catch(() => [])

  // Posts copying an existing page (canonical_path set) stay out: a sitemap
  // should only list canonical URLs, and those pages are listed under /work.
  const canonicalPosts = posts.filter((post) => !post.canonical_path)
  const newestPost = canonicalPosts.reduce<Date | undefined>((latest, post) => {
    const updated = new Date(post.updated_at)
    return !latest || updated > latest ? updated : latest
  }, undefined)

  return [
    // Static pages other than /work carry no lastmod: we don't track when their copy changes,
    // and a lastmod that's always "now" teaches crawlers to ignore it.
    ...routes.map(({ path, priority, changeFrequency }) => ({
      url: `${SITE_URL}${path}`,
      ...(path === '/blog' && newestPost ? { lastModified: newestPost } : {}),
      ...(path === '/work' ? { lastModified: WORK_UPDATED } : {}),
      changeFrequency,
      priority,
    })),
    ...canonicalPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated_at),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
