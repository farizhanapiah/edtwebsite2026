import { SITE_URL } from '@/lib/seo'

// IndexNow: tells Bing (and Yandex, Seznam, Naver…) a URL changed, so it's
// recrawled within minutes instead of days. Bing's index feeds ChatGPT search,
// Copilot and Meta AI.
//
// Setup: set INDEXNOW_KEY (8–128 letters, digits or dashes) in Vercel. The key
// file is then served at https://www.weareedt.com/<key>.txt (see next.config.ts).

const KEY_RE = /^[a-zA-Z0-9-]{8,128}$/

export function indexNowKey(): string | null {
  const key = process.env.INDEXNOW_KEY?.trim()
  return key && KEY_RE.test(key) ? key : null
}

// Never throws: a failed ping is logged and publishing carries on.
export async function pingIndexNow(paths: string[]): Promise<void> {
  const key = indexNowKey()
  if (!key) {
    console.warn('[indexnow] INDEXNOW_KEY not set; skipping ping')
    return
  }
  // Preview deployments must not announce production URLs.
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') return

  const urlList = [...new Set(paths)].map((p) => `${SITE_URL}${p}`)
  if (!urlList.length) return
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key,
        keyLocation: `${SITE_URL}/${key}.txt`,
        urlList,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    // 200 = accepted, 202 = accepted, key validation pending.
    if (res.ok) console.info(`[indexnow] submitted ${urlList.length} URL(s): ${res.status}`)
    else console.error(`[indexnow] ping failed: HTTP ${res.status} ${await res.text().catch(() => '')}`)
  } catch (err) {
    console.error('[indexnow] ping failed:', err)
  }
}
