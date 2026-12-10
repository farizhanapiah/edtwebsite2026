'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent, type ReactNode } from 'react'
import { readFirstTouch, trackEvent } from '@/lib/analytics'

type ThankYouType = 'contact' | 'lead' | 'partner' | 'newsletter'

const EVENT_NAME: Record<ThankYouType, string> = {
  contact: 'Enquiry',
  lead: 'Enquiry',
  partner: 'Partner Enquiry',
  newsletter: 'Newsletter Signup',
}

export default function FormspreeForm({
  endpoint,
  thankYouType,
  className,
  children,
}: {
  endpoint: string
  thankYouType: ThankYouType
  className?: string
  children: ReactNode
}) {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setError(null)

    const formEl = e.currentTarget
    const data = new FormData(formEl)
    // Where this visitor first arrived (e.g. a blog post), so every enquiry email
    // shows which page brought the lead in.
    const touch = readFirstTouch()
    if (touch) {
      data.set('Landing page', touch.landing_page)
      data.set('Came from', touch.referrer)
      if (touch.utm) data.set('Campaign', touch.utm)
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })

      if (res.ok) {
        trackEvent(EVENT_NAME[thankYouType], {
          landing_page: touch?.landing_page ?? 'unknown',
          form_page: window.location.pathname,
          referrer: touch?.referrer ?? 'unknown',
          campaign: touch?.utm || null,
        })
        router.push(`/thank-you?type=${thankYouType}`)
        return
      }

      const json = await res.json().catch(() => null)
      const message =
        json?.errors?.[0]?.message ||
        'Submission failed. Please try again later.'
      setError(message)
      setSubmitting(false)
    } catch {
      setError('Network error. Please try again later.')
      setSubmitting(false)
    }
  }

  return (
    <form
      action={endpoint}
      method="POST"
      onSubmit={handleSubmit}
      className={className}
      aria-busy={submitting}
    >
      <fieldset disabled={submitting} className="contents">
        {children}
      </fieldset>
      {error && (
        <p role="alert" className="text-red-400 text-sm mt-2">
          {error}
        </p>
      )}
    </form>
  )
}
