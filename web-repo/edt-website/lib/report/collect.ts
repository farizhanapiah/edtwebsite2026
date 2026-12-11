import { gaReport, getAccessToken, gscQuery, readServiceAccount, type GaRow, type GscRow } from './google'

// Gathers everything the daily traffic email shows. Each section is fetched on
// its own; a section that fails is listed in `errors` and the rest still send.

export type Totals = {
  users: number
  newUsers: number
  sessions: number
  views: number
  engagementRate: number // 0..1
  avgSessionSec: number
}

export type DailyData = {
  date: string // the reported day, YYYY-MM-DD (Malaysia time)
  propertyId: string
  totals: Totals | null
  baseline: Totals | null // daily average of the 7 days before
  trend: { date: string; users: number }[]
  countries: { name: string; users: number; sessions: number }[]
  channels: { name: string; sessions: number; users: number }[]
  sources: { name: string; sessions: number }[]
  pages: { path: string; views: number; users: number; avgSec: number }[]
  blog: { path: string; views: number; views7: number; half7: number; finished7: number; clicks7: number }[]
  leads: { event: string; landing: string; source: string; count: number }[]
  leads7: { event: string; count: number }[]
  devices: { name: string; users: number }[]
  search: {
    start: string
    end: string
    totals: { clicks: number; impressions: number; ctr: number; position: number } | null
    queries: GscRow[]
    pages: GscRow[]
    countries: GscRow[]
  } | null
  errors: string[]
}

export const LEAD_EVENTS = ['enquiry', 'partner_enquiry', 'newsletter_signup']
const BLOG_EVENTS = ['blog_half_read', 'blog_finished', 'blog_link_click']

const TZ = 'Asia/Kuala_Lumpur'
export function dayInMalaysia(offsetDays: number, from = new Date()): string {
  const d = new Date(from.getTime() + offsetDays * 86_400_000)
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d)
}

export class ReportNotConfigured extends Error {}

export async function collectDailyData(): Promise<DailyData> {
  const propertyId = process.env.GA_PROPERTY_ID?.trim()
  const sa = readServiceAccount()
  if (!propertyId || !sa) {
    throw new ReportNotConfigured('Set GA_PROPERTY_ID and GOOGLE_SERVICE_ACCOUNT_JSON in Vercel to enable the daily report.')
  }
  const site = process.env.GSC_SITE?.trim() || 'sc-domain:weareedt.com'
  const token = await getAccessToken(sa, [
    'https://www.googleapis.com/auth/analytics.readonly',
    'https://www.googleapis.com/auth/webmasters.readonly',
  ])

  const errors: string[] = []
  const safe = async <T>(label: string, fallback: T, fn: () => Promise<T>): Promise<T> => {
    try {
      return await fn()
    } catch (e) {
      errors.push(`${label}: ${e instanceof Error ? e.message : String(e)}`)
      return fallback
    }
  }

  const Y = [{ startDate: 'yesterday', endDate: 'yesterday' }]
  const WEEK = [{ startDate: '7daysAgo', endDate: 'yesterday' }]
  const ga = (body: Record<string, unknown>) => gaReport(token, propertyId, body)
  const m = (...names: string[]) => names.map((name) => ({ name }))
  const d = (...names: string[]) => names.map((name) => ({ name }))
  const inList = (field: string, values: string[]) => ({
    filter: { fieldName: field, inListFilter: { values } },
  })
  const blogOnly = { filter: { fieldName: 'pagePath', stringFilter: { matchType: 'BEGINS_WITH', value: '/blog/' } } }
  const TOTAL_METRICS = m('activeUsers', 'newUsers', 'sessions', 'screenPageViews', 'engagementRate', 'averageSessionDuration')
  const toTotals = (r: GaRow | undefined, divide = 1): Totals | null =>
    r
      ? {
          users: r.mets[0] / divide,
          newUsers: r.mets[1] / divide,
          sessions: r.mets[2] / divide,
          views: r.mets[3] / divide,
          engagementRate: r.mets[4],
          avgSessionSec: r.mets[5],
        }
      : null

  const sections = await Promise.all([
    safe('Totals', null as Totals | null, async () =>
      toTotals((await ga({ dateRanges: Y, metrics: TOTAL_METRICS }))[0]) ?? toTotals({ dims: [], mets: [0, 0, 0, 0, 0, 0] }),
    ),
    safe('7-day baseline', null as Totals | null, async () =>
      toTotals((await ga({ dateRanges: [{ startDate: '8daysAgo', endDate: '2daysAgo' }], metrics: TOTAL_METRICS }))[0], 7),
    ),
    safe('Trend', [] as DailyData['trend'], async () =>
      (
        await ga({
          dateRanges: [{ startDate: '14daysAgo', endDate: 'yesterday' }],
          dimensions: d('date'),
          metrics: m('activeUsers'),
          orderBys: [{ dimension: { dimensionName: 'date' } }],
          keepEmptyRows: true,
        })
      ).map((r) => ({ date: `${r.dims[0].slice(0, 4)}-${r.dims[0].slice(4, 6)}-${r.dims[0].slice(6)}`, users: r.mets[0] })),
    ),
    safe('Countries', [] as DailyData['countries'], async () =>
      (await ga({ dateRanges: Y, dimensions: d('country'), metrics: m('activeUsers', 'sessions'), limit: 10, orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }] })).map((r) => ({
        name: r.dims[0],
        users: r.mets[0],
        sessions: r.mets[1],
      })),
    ),
    safe('Channels', [] as DailyData['channels'], async () =>
      (await ga({ dateRanges: Y, dimensions: d('sessionDefaultChannelGroup'), metrics: m('sessions', 'activeUsers'), orderBys: [{ metric: { metricName: 'sessions' }, desc: true }] })).map((r) => ({
        name: r.dims[0],
        sessions: r.mets[0],
        users: r.mets[1],
      })),
    ),
    safe('Sources', [] as DailyData['sources'], async () =>
      (await ga({ dateRanges: Y, dimensions: d('sessionSourceMedium'), metrics: m('sessions'), limit: 10, orderBys: [{ metric: { metricName: 'sessions' }, desc: true }] })).map((r) => ({
        name: r.dims[0],
        sessions: r.mets[0],
      })),
    ),
    safe('Pages', [] as DailyData['pages'], async () =>
      (
        await ga({
          dateRanges: Y,
          dimensions: d('pagePath'),
          metrics: m('screenPageViews', 'activeUsers', 'userEngagementDuration'),
          limit: 15,
          orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
        })
      ).map((r) => ({ path: r.dims[0], views: r.mets[0], users: r.mets[1], avgSec: r.mets[1] ? r.mets[2] / r.mets[1] : 0 })),
    ),
    safe('Blog', [] as DailyData['blog'], async () => {
      const [viewsY, views7, events7] = await Promise.all([
        ga({ dateRanges: Y, dimensions: d('pagePath'), metrics: m('screenPageViews'), dimensionFilter: blogOnly, limit: 100 }),
        ga({ dateRanges: WEEK, dimensions: d('pagePath'), metrics: m('screenPageViews'), dimensionFilter: blogOnly, limit: 100 }),
        ga({
          dateRanges: WEEK,
          dimensions: d('pagePath', 'eventName'),
          metrics: m('eventCount'),
          dimensionFilter: { andGroup: { expressions: [blogOnly, inList('eventName', BLOG_EVENTS)] } },
          limit: 300,
        }),
      ])
      const rows = new Map<string, DailyData['blog'][number]>()
      const row = (path: string) => {
        const p = path.replace(/\/$/, '')
        if (!rows.has(p)) rows.set(p, { path: p, views: 0, views7: 0, half7: 0, finished7: 0, clicks7: 0 })
        return rows.get(p)!
      }
      viewsY.forEach((r) => (row(r.dims[0]).views += r.mets[0]))
      views7.forEach((r) => (row(r.dims[0]).views7 += r.mets[0]))
      events7.forEach((r) => {
        const x = row(r.dims[0])
        if (r.dims[1] === 'blog_half_read') x.half7 += r.mets[0]
        if (r.dims[1] === 'blog_finished') x.finished7 += r.mets[0]
        if (r.dims[1] === 'blog_link_click') x.clicks7 += r.mets[0]
      })
      return [...rows.values()].sort((a, b) => b.views7 - a.views7 || b.views - a.views)
    }),
    safe('Leads', [] as DailyData['leads'], async () =>
      (
        await ga({
          dateRanges: Y,
          dimensions: d('eventName', 'landingPage', 'sessionSourceMedium'),
          metrics: m('eventCount'),
          dimensionFilter: inList('eventName', LEAD_EVENTS),
          limit: 50,
        })
      ).map((r) => ({ event: r.dims[0], landing: r.dims[1], source: r.dims[2], count: r.mets[0] })),
    ),
    safe('Leads (7 days)', [] as DailyData['leads7'], async () =>
      (await ga({ dateRanges: WEEK, dimensions: d('eventName'), metrics: m('eventCount'), dimensionFilter: inList('eventName', LEAD_EVENTS) })).map((r) => ({
        event: r.dims[0],
        count: r.mets[0],
      })),
    ),
    safe('Devices', [] as DailyData['devices'], async () =>
      (await ga({ dateRanges: Y, dimensions: d('deviceCategory'), metrics: m('activeUsers'), orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }] })).map((r) => ({
        name: r.dims[0],
        users: r.mets[0],
      })),
    ),
    safe('Google Search', null as DailyData['search'], async () => {
      const start = dayInMalaysia(-7)
      const end = dayInMalaysia(-1)
      const q = (body: Record<string, unknown>) => gscQuery(token, site, { startDate: start, endDate: end, dataState: 'all', ...body })
      const [tot, queries, pages, countries] = await Promise.all([
        q({}),
        q({ dimensions: ['query'], rowLimit: 15 }),
        q({ dimensions: ['page'], rowLimit: 10 }),
        q({ dimensions: ['country'], rowLimit: 8 }),
      ])
      const t = tot[0]
      return {
        start,
        end,
        totals: t ? { clicks: t.clicks, impressions: t.impressions, ctr: t.ctr, position: t.position } : null,
        queries,
        pages,
        countries,
      }
    }),
  ])

  const [totals, baseline, trend, countries, channels, sources, pages, blog, leads, leads7, devices, search] = sections as [
    DailyData['totals'], DailyData['baseline'], DailyData['trend'], DailyData['countries'], DailyData['channels'],
    DailyData['sources'], DailyData['pages'], DailyData['blog'], DailyData['leads'], DailyData['leads7'],
    DailyData['devices'], DailyData['search'],
  ]

  return {
    date: dayInMalaysia(-1),
    propertyId,
    totals, baseline, trend, countries, channels, sources, pages, blog, leads, leads7, devices, search,
    errors,
  }
}
