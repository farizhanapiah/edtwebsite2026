import { NextResponse, type NextRequest } from 'next/server'
import { Resend } from 'resend'
import { collectDailyData, ReportNotConfigured } from '@/lib/report/collect'
import { renderDailyReport } from '@/lib/report/render'

// Daily traffic email. Vercel Cron calls this every morning (see vercel.json)
// with "Authorization: Bearer $CRON_SECRET".
//   ?format=html  returns the email as a web page instead of sending it
export const dynamic = 'force-dynamic'
export const maxDuration = 60

const list = (v?: string) => (v || '').split(',').map((s) => s.trim()).filter(Boolean)

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let report
  try {
    report = renderDailyReport(await collectDailyData())
  } catch (e) {
    const status = e instanceof ReportNotConfigured ? 503 : 500
    console.error('[daily-report]', e)
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Report failed' }, { status })
  }

  if (req.nextUrl.searchParams.get('format') === 'html') {
    return new NextResponse(report.html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.REPORT_EMAIL_FROM || process.env.APPLICATION_NOTIFY_FROM
  const to = list(process.env.REPORT_EMAIL_TO || process.env.APPLICATION_NOTIFY_TO)
  if (!apiKey || !from || !to.length) {
    return NextResponse.json({ error: 'Email is not configured (RESEND_API_KEY, REPORT_EMAIL_FROM, REPORT_EMAIL_TO).' }, { status: 503 })
  }

  const { data, error } = await new Resend(apiKey).emails.send({ from, to, subject: report.subject, html: report.html })
  if (error) {
    console.error('[daily-report] send failed', error)
    return NextResponse.json({ error: error.message }, { status: 502 })
  }
  return NextResponse.json({ sent: true, id: data?.id, to: to.length, subject: report.subject })
}
