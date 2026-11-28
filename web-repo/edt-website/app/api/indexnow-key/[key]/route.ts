import { indexNowKey } from '@/lib/indexnow'

// Serves the IndexNow key file. Public URL: /<INDEXNOW_KEY>.txt (rewritten
// here in next.config.ts). Any other key returns 404.
export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params
  const expected = indexNowKey()
  if (!expected || key !== expected) {
    return new Response('Not found', { status: 404 })
  }
  return new Response(expected, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
