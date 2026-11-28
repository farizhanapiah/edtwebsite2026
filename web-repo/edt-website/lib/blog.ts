import { createSupabaseAdminClient, BLOG_BUCKET, BLOG_TABLE } from '@/lib/supabase/admin'
import type { BlogPost } from '@/lib/types'

// Server-only helpers for the public blog. Posts are HTML files built in
// Claude and uploaded from /admin/blog; metadata lives in the blog_posts table.

const LIST_COLUMNS =
  'id, slug, title, excerpt, category, status, published_at, file_path, cover_path, og_image_path, seo_title, seo_description, canonical_path, read_minutes, created_at, updated_at'

// Public URL for an object in the (public) blog bucket.
export function blogFileUrl(path: string | null): string | null {
  if (!path) return null
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL
  return `${base}/storage/v1/object/public/${BLOG_BUCKET}/${path}`
}

// Live posts only: published and not scheduled for the future.
export async function getLivePosts(limit?: number): Promise<BlogPost[]> {
  const admin = createSupabaseAdminClient()
  let query = admin
    .from(BLOG_TABLE)
    .select(LIST_COLUMNS)
    .eq('status', 'published')
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false })
  if (limit) query = query.limit(limit)
  const { data } = await query
  return (data ?? []) as BlogPost[]
}

export async function getLivePostBySlug(slug: string): Promise<BlogPost | null> {
  const admin = createSupabaseAdminClient()
  const { data } = await admin
    .from(BLOG_TABLE)
    .select(LIST_COLUMNS)
    .eq('slug', slug)
    .eq('status', 'published')
    .lte('published_at', new Date().toISOString())
    .maybeSingle()
  return (data as BlogPost | null) ?? null
}

export async function getPostHtml(post: Pick<BlogPost, 'file_path'>): Promise<string | null> {
  const admin = createSupabaseAdminClient()
  const { data, error } = await admin.storage.from(BLOG_BUCKET).download(post.file_path)
  if (error || !data) return null
  return data.text()
}

// Turning the uploaded HTML into page markup lives in lib/blog-html.ts.
export { prepareBlogHtml, type PreparedPost } from '@/lib/blog-html'

// ~220 words per minute, based on visible text.
export function estimateReadMinutes(raw: string): number {
  const body = raw.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? raw
  const text = body
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}
