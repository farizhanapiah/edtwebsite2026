import type { Metadata } from 'next'
import './globals.css'
import SiteChrome from '@/components/layout/SiteChrome'
import SiteAnalytics from '@/components/analytics/SiteAnalytics'
import { SITE_URL } from '@/lib/seo'
import { ORGANIZATION_SCHEMA, jsonLd } from '@/lib/schema'

export const metadata: Metadata = {
  title: {
    default: 'EDT | Immersive AR VR MR Experiences & AI Avatars Malaysia',
    template: '%s | EDT',
  },
  description:
    "Malaysia's leading experiential technology studio. AR, VR, MR, AI holograms and immersive activations for brands, events, tourism and government across Southeast Asia.",
  metadataBase: new URL(SITE_URL),
  // No site-wide canonical, hreflang or og:url here: child pages inherit
  // these, so a value set here would point every page at the homepage. Each
  // page sets its own canonical (alternates.canonical).
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_MY',
    siteName: 'Experiential Design Team',
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon/favicon.ico', sizes: 'any' },
    ],
    apple: '/favicon/apple-touch-icon.png',
  },
  manifest: '/favicon/site.webmanifest',
  applicationName: 'Experiential Design Team',
  authors: [{ name: 'Experiential Design Team', url: SITE_URL }],
  creator: 'Experiential Design Team',
  publisher: 'Experiential Design Team',
  category: 'Creative Technology',
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#2D2DFF" />
      </head>
      <body className="bg-edt-black text-white font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ORGANIZATION_SCHEMA) }} />
        <SiteChrome>{children}</SiteChrome>
        <SiteAnalytics />
      </body>
    </html>
  )
}
