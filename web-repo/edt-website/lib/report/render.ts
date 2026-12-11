import type { DailyData, Totals } from './collect'

// Renders the daily traffic email. Inline styles and tables only, so it reads
// the same in Gmail, Outlook and Apple Mail.

const BLUE = '#2D2DFF'
const INK = '#0A0A0A'
const GREY = '#6B6B6B'
const LINE = '#E6E6E6'
const FOCUS = new Set(['Malaysia', 'Singapore'])

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const n = (v: number) => (Math.round(v) || 0).toLocaleString('en-US')
const pct = (v: number, digits = 0) => `${(v * 100).toFixed(digits)}%`
const dur = (sec: number) => {
  const s = Math.round(sec)
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`
}
const shortPath = (p: string) => (p.length > 58 ? `${p.slice(0, 55)}…` : p)
const pageUrl = (p: string) => (p.startsWith('http') ? p : `https://www.weareedt.com${p}`)
const stripHost = (u: string) => u.replace(/^https?:\/\/(www\.)?weareedt\.com/, '') || '/'

const GSC_COUNTRIES: Record<string, string> = {
  mys: 'Malaysia', sgp: 'Singapore', idn: 'Indonesia', phl: 'Philippines', tha: 'Thailand', vnm: 'Vietnam',
  usa: 'United States', gbr: 'United Kingdom', aus: 'Australia', ind: 'India', hkg: 'Hong Kong', chn: 'China',
  jpn: 'Japan', kor: 'South Korea', qat: 'Qatar', are: 'UAE', sau: 'Saudi Arabia', can: 'Canada', deu: 'Germany',
}

const LEAD_LABEL: Record<string, string> = {
  enquiry: 'Enquiry',
  partner_enquiry: 'Partner enquiry',
  newsletter_signup: 'Newsletter sign-up',
}

function change(now: number, base: number | undefined): string {
  if (base === undefined || base === null) return ''
  if (base < 0.5) return now > 0 ? `<span style="color:#0A7F3F">new</span>` : `<span style="color:${GREY}">—</span>`
  const c = (now - base) / base
  if (Math.abs(c) < 0.05) return `<span style="color:${GREY}">≈ usual</span>`
  const up = c > 0
  return `<span style="color:${up ? '#0A7F3F' : '#B42318'}">${up ? '▲' : '▼'} ${Math.abs(Math.round(c * 100))}%</span>`
}

const h2 = (title: string, note = '') =>
  `<tr><td style="padding:28px 0 8px"><div style="font-size:12px;letter-spacing:1.5px;text-transform:uppercase;font-weight:700;color:${INK}">${title}</div>${
    note ? `<div style="font-size:12px;color:${GREY};margin-top:2px">${note}</div>` : ''
  }</td></tr>`

function table(head: string[], rows: string[][], align: ('l' | 'r')[] = []): string {
  if (!rows.length) return `<tr><td style="font-size:13px;color:${GREY};padding:6px 0">No data yet.</td></tr>`
  const th = head
    .map((h, i) => `<th style="text-align:${align[i] === 'r' ? 'right' : 'left'};font-size:11px;color:${GREY};font-weight:600;padding:6px 8px 6px ${i ? 8 : 0}px;border-bottom:1px solid ${LINE}">${h}</th>`)
    .join('')
  const tr = rows
    .map(
      (r) =>
        `<tr>${r
          .map((c, i) => `<td style="text-align:${align[i] === 'r' ? 'right' : 'left'};font-size:13px;padding:7px 8px 7px ${i ? 8 : 0}px;border-bottom:1px solid ${LINE};vertical-align:top">${c}</td>`)
          .join('')}</tr>`,
    )
    .join('')
  return `<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${th ? `<tr>${th}</tr>` : ''}${tr}</table></td></tr>`
}

const link = (href: string, text: string) => `<a href="${esc(href)}" style="color:${BLUE};text-decoration:none">${esc(text)}</a>`

function tiles(t: Totals, b: Totals | null): string {
  const items: [string, string, string][] = [
    ['Visitors', n(t.users), change(t.users, b?.users)],
    ['Sessions', n(t.sessions), change(t.sessions, b?.sessions)],
    ['Page views', n(t.views), change(t.views, b?.views)],
    ['New visitors', n(t.newUsers), change(t.newUsers, b?.newUsers)],
    ['Engaged sessions', pct(t.engagementRate), b ? `<span style="color:${GREY}">avg ${pct(b.engagementRate)}</span>` : ''],
    ['Avg. session', dur(t.avgSessionSec), b ? `<span style="color:${GREY}">avg ${dur(b.avgSessionSec)}</span>` : ''],
  ]
  const cell = ([label, value, delta]: [string, string, string]) =>
    `<td width="33%" class="tile" style="padding:14px 12px;border:1px solid ${LINE};vertical-align:top"><div style="font-size:11px;color:${GREY};text-transform:uppercase;letter-spacing:1px">${label}</div><div class="big" style="font-size:24px;font-weight:700;color:${INK};margin:4px 0 2px">${value}</div><div style="font-size:12px">${delta}</div></td>`
  return `<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>${items.slice(0, 3).map(cell).join('')}</tr><tr>${items
    .slice(3)
    .map(cell)
    .join('')}</tr></table><div style="font-size:11px;color:${GREY};margin-top:6px">Change is against the daily average of the previous 7 days.</div></td></tr>`
}

function trend(rows: DailyData['trend']): string {
  if (!rows.length) return ''
  const max = Math.max(1, ...rows.map((r) => r.users))
  const body = rows
    .map((r, i) => {
      const w = Math.max(1, Math.round((r.users / max) * 100))
      const day = new Date(`${r.date}T00:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' })
      const last = i === rows.length - 1
      return `<tr><td style="font-size:12px;color:${GREY};padding:2px 8px 2px 0;white-space:nowrap" width="90">${day}</td><td style="padding:2px 0"><div style="background:${last ? BLUE : '#B9B9FF'};height:12px;width:${w}%;font-size:0;line-height:0">&nbsp;</div></td><td style="font-size:12px;text-align:right;padding:2px 0 2px 8px" width="40">${n(r.users)}</td></tr>`
    })
    .join('')
  return `<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${body}</table></td></tr>`
}

function insights(d: DailyData): string[] {
  const out: string[] = []
  const t = d.totals
  const b = d.baseline
  if (t && b && b.users >= 1) {
    const c = (t.users - b.users) / b.users
    if (c >= 0.3) out.push(`Traffic was <b>${Math.round(c * 100)}% above</b> a normal day. Check the sources below for what drove it.`)
    if (c <= -0.3) out.push(`Traffic was <b>${Math.round(-c * 100)}% below</b> a normal day.`)
  }
  const focus = d.countries.filter((c) => FOCUS.has(c.name)).reduce((s, c) => s + c.users, 0)
  const all = d.countries.reduce((s, c) => s + c.users, 0)
  if (all > 0) out.push(`<b>${pct(focus / all)}</b> of yesterday's visitors were in Malaysia or Singapore.`)
  const top = d.blog.find((p) => p.views7 >= 5)
  if (top) {
    const finish = top.views7 ? top.finished7 / top.views7 : 0
    out.push(`Most-read post this week: ${link(pageUrl(top.path), shortPath(top.path.replace('/blog/', '')))} — ${n(top.views7)} views, ${pct(Math.min(1, finish))} read to the end.`)
  }
  const page2 = (d.search?.queries ?? []).filter((q) => q.position >= 8 && q.position <= 20 && q.impressions >= 5)
  if (page2.length) {
    out.push(
      `Page-2 opportunities on Google (position 8–20): ${page2
        .slice(0, 3)
        .map((q) => `“${esc(q.keys[0])}” (#${q.position.toFixed(0)})`)
        .join(', ')}. Updating the matching post can move these to page 1.`,
    )
  }
  const leads = d.leads.reduce((s, l) => s + (l.event === 'newsletter_signup' ? 0 : l.count), 0)
  if (leads) out.push(`<b>${leads} enquir${leads === 1 ? 'y' : 'ies'}</b> came in yesterday. Sources are listed below.`)
  return out
}

export function renderDailyReport(d: DailyData): { subject: string; html: string } {
  const day = new Date(`${d.date}T00:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  const ga = `https://analytics.google.com/analytics/web/#/p${d.propertyId}/reports/intelligenthome`
  const gaPages = `https://analytics.google.com/analytics/web/#/p${d.propertyId}/reports/explorer?r=all-pages-and-screens`
  const gsc = 'https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Aweareedt.com'
  const vercel = 'https://vercel.com/farizhanapiahs-projects/edtwebsite2026/analytics'

  const btn = (href: string, text: string, primary = false) =>
    `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:10px 16px;font-size:13px;font-weight:600;text-decoration:none;${
      primary ? `background:${BLUE};color:#ffffff` : `background:#ffffff;color:${INK};border:1px solid ${INK}`
    }">${text}</a>`

  const parts: string[] = []
  const t = d.totals

  const notes = insights(d)
  if (notes.length) {
    parts.push(h2('Today’s takeaways'))
    parts.push(`<tr><td><ul style="margin:0;padding-left:18px">${notes.map((x) => `<li style="font-size:14px;line-height:1.5;margin:0 0 6px">${x}</li>`).join('')}</ul></td></tr>`)
  }

  if (t) {
    parts.push(h2('Yesterday at a glance'))
    parts.push(tiles(t, d.baseline))
  }

  const leadTotal7 = d.leads7.reduce((s, l) => s + l.count, 0)
  parts.push(h2('Leads', `Last 7 days: ${d.leads7.length ? d.leads7.map((l) => `${n(l.count)} ${LEAD_LABEL[l.event] ?? l.event}`).join(' · ') : 'none yet'}`))
  parts.push(
    d.leads.length
      ? table(
          ['Type', 'First landed on', 'Source', '#'],
          d.leads.map((l) => [LEAD_LABEL[l.event] ?? esc(l.event), link(pageUrl(l.landing), shortPath(l.landing)), esc(l.source), n(l.count)]),
          ['l', 'l', 'l', 'r'],
        )
      : `<tr><td style="font-size:13px;color:${GREY};padding:4px 0">No enquiries or sign-ups yesterday${leadTotal7 ? '' : ''}.</td></tr>`,
  )

  parts.push(h2('Visitors, last 14 days'))
  parts.push(trend(d.trend))

  parts.push(h2('Where visitors are', 'Malaysia and Singapore in bold'))
  parts.push(
    table(
      ['Country', 'Visitors', 'Sessions'],
      d.countries.map((c) => [FOCUS.has(c.name) ? `<b>${esc(c.name)}</b>` : esc(c.name), n(c.users), n(c.sessions)]),
      ['l', 'r', 'r'],
    ),
  )

  parts.push(h2('How they found the site'))
  parts.push(table(['Channel', 'Sessions', 'Visitors'], d.channels.map((c) => [esc(c.name), n(c.sessions), n(c.users)]), ['l', 'r', 'r']))
  if (d.sources.length) {
    parts.push(h2('Top sources'))
    parts.push(table(['Source / medium', 'Sessions'], d.sources.map((s) => [esc(s.name), n(s.sessions)]), ['l', 'r']))
  }

  parts.push(h2('Blog performance', 'Views yesterday and over the last 7 days; reading and clicks are for the last 7 days'))
  parts.push(
    table(
      ['Post', 'Yest.', '7 days', 'Read half', 'Finished', 'Clicks on'],
      d.blog
        .filter((p) => p.views7 > 0)
        .map((p) => {
          const r = (x: number) => (p.views7 ? pct(Math.min(1, x / p.views7)) : '—')
          return [link(pageUrl(p.path), shortPath(p.path.replace('/blog/', ''))), n(p.views), n(p.views7), r(p.half7), r(p.finished7), n(p.clicks7)]
        }),
      ['l', 'r', 'r', 'r', 'r', 'r'],
    ),
  )

  parts.push(h2('Top pages yesterday'))
  parts.push(
    table(
      ['Page', 'Views', 'Visitors', 'Avg. time'],
      d.pages.map((p) => [link(pageUrl(p.path), shortPath(p.path)), n(p.views), n(p.users), dur(p.avgSec)]),
      ['l', 'r', 'r', 'r'],
    ),
  )

  if (d.search) {
    const s = d.search
    parts.push(
      h2(
        'Google Search, last 7 days',
        `${s.start} to ${s.end}. The latest 1–2 days are still being processed by Google.`,
      ),
    )
    if (s.totals) {
      parts.push(
        `<tr><td style="font-size:14px;padding:2px 0 8px"><b>${n(s.totals.clicks)}</b> clicks · <b>${n(s.totals.impressions)}</b> impressions · ${pct(s.totals.ctr, 1)} CTR · average position ${s.totals.position.toFixed(1)}</td></tr>`,
      )
    }
    parts.push(h2('What people searched'))
    parts.push(
      table(
        ['Search query', 'Clicks', 'Impr.', 'Position'],
        s.queries.map((q) => [esc(q.keys[0]), n(q.clicks), n(q.impressions), q.position.toFixed(1)]),
        ['l', 'r', 'r', 'r'],
      ),
    )
    parts.push(h2('Pages shown in search'))
    parts.push(
      table(
        ['Page', 'Clicks', 'Impr.', 'Position'],
        s.pages.map((q) => [link(q.keys[0], shortPath(stripHost(q.keys[0]))), n(q.clicks), n(q.impressions), q.position.toFixed(1)]),
        ['l', 'r', 'r', 'r'],
      ),
    )
    parts.push(h2('Search by country'))
    parts.push(
      table(
        ['Country', 'Clicks', 'Impr.', 'Position'],
        s.countries.map((q) => {
          const name = GSC_COUNTRIES[q.keys[0]] ?? q.keys[0].toUpperCase()
          return [FOCUS.has(name) ? `<b>${name}</b>` : name, n(q.clicks), n(q.impressions), q.position.toFixed(1)]
        }),
        ['l', 'r', 'r', 'r'],
      ),
    )
  }

  if (d.devices.length) {
    const all = d.devices.reduce((s, x) => s + x.users, 0) || 1
    parts.push(h2('Devices'))
    parts.push(`<tr><td style="font-size:14px">${d.devices.map((x) => `${esc(x.name[0].toUpperCase() + x.name.slice(1))} ${pct(x.users / all)}`).join(' · ')}</td></tr>`)
  }

  if (d.errors.length) {
    parts.push(h2('Sections that could not load'))
    parts.push(`<tr><td style="font-size:12px;color:#B42318">${d.errors.map(esc).join('<br>')}</td></tr>`)
  }

  const html = `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>@media (max-width:480px){.outer{padding:0!important}.px{padding-left:16px!important;padding-right:16px!important}.tile{padding:10px 8px!important}.big{font-size:19px!important}}</style></head><body style="margin:0;padding:0;background:#F4F4F4">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F4F4"><tr><td align="center" class="outer" style="padding:24px 12px">
<table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;background:#ffffff;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:${INK}">
<tr><td class="px" style="background:${INK};padding:22px 28px"><div style="color:#ffffff;font-size:12px;letter-spacing:2px;text-transform:uppercase;font-weight:700">EDT · weareedt.com</div><div style="color:#ffffff;font-size:22px;font-weight:700;margin-top:6px">Daily traffic report</div><div style="color:#BDBDBD;font-size:13px;margin-top:2px">${day} (Malaysia time)</div></td></tr>
<tr><td class="px" style="padding:20px 28px 0">${btn(ga, 'Open Google Analytics →', true)}${btn(gaPages, 'All pages')}${btn(gsc, 'Search Console')}${btn(vercel, 'Vercel Analytics')}</td></tr>
<tr><td class="px" style="padding:0 28px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${parts.join('\n')}</table></td></tr>
<tr><td class="px" style="padding:16px 28px;border-top:1px solid ${LINE};font-size:11px;color:${GREY}">Sent every morning from weareedt.com. Data: Google Analytics 4 (yesterday, Malaysia time) and Google Search Console. Recipients are set by REPORT_EMAIL_TO in Vercel.</td></tr>
</table></td></tr></table></body></html>`

  const subject = t
    ? `EDT web traffic ${d.date}: ${n(t.users)} visitors, ${n(t.views)} views${d.leads.some((l) => l.event !== 'newsletter_signup') ? ' · new enquiry' : ''}`
    : `EDT web traffic ${d.date}`
  return { subject, html }
}
