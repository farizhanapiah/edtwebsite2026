import { createSign } from 'node:crypto'

// Minimal Google API client for a service account: signs a JWT, swaps it for an
// access token, and calls the GA4 Data API and the Search Console API over REST.

type ServiceAccount = { client_email: string; private_key: string }

export function readServiceAccount(): ServiceAccount | null {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim()
  if (!raw) return null
  try {
    const json = raw.startsWith('{') ? raw : Buffer.from(raw, 'base64').toString('utf8')
    const sa = JSON.parse(json) as ServiceAccount
    return sa.client_email && sa.private_key ? sa : null
  } catch {
    return null
  }
}

const b64url = (v: string | Buffer) => Buffer.from(v).toString('base64url')

export async function getAccessToken(sa: ServiceAccount, scopes: string[]): Promise<string> {
  const now = Math.floor(Date.now() / 1000)
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: scopes.join(' '),
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    }),
  )
  const signer = createSign('RSA-SHA256')
  signer.update(`${header}.${claims}`)
  const jwt = `${header}.${claims}.${b64url(signer.sign(sa.private_key))}`

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
  })
  const data = (await res.json()) as { access_token?: string; error_description?: string; error?: string }
  if (!res.ok || !data.access_token) throw new Error(`Google auth failed: ${data.error_description || data.error || res.status}`)
  return data.access_token
}

async function postJson<T>(url: string, token: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20_000),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const msg = (data as { error?: { message?: string } }).error?.message || `HTTP ${res.status}`
    throw new Error(msg)
  }
  return data as T
}

// ── GA4 Data API ──
export type GaRow = { dims: string[]; mets: number[] }

type GaResponse = {
  rows?: { dimensionValues?: { value: string }[]; metricValues?: { value: string }[] }[]
}

export async function gaReport(token: string, propertyId: string, body: Record<string, unknown>): Promise<GaRow[]> {
  const data = await postJson<GaResponse>(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
    token,
    body,
  )
  return (data.rows ?? []).map((r) => ({
    dims: (r.dimensionValues ?? []).map((d) => d.value),
    mets: (r.metricValues ?? []).map((m) => Number(m.value) || 0),
  }))
}

// ── Search Console API ──
export type GscRow = { keys: string[]; clicks: number; impressions: number; ctr: number; position: number }

export async function gscQuery(token: string, site: string, body: Record<string, unknown>): Promise<GscRow[]> {
  const data = await postJson<{ rows?: GscRow[] }>(
    `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`,
    token,
    body,
  )
  return data.rows ?? []
}
