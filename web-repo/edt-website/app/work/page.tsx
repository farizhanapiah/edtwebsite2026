import type { Metadata } from 'next'
import Link from 'next/link'
import WorkGrid from '@/components/WorkGrid'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Portfolio | EDT Immersive Experience Case Studies Malaysia',
  description:
    "Explore EDT's portfolio: 52,000+ AR impressions, Guinness World Records, and experiential campaigns for Malaysia's biggest brands and government agencies.",
  alternates: {
    canonical: '/work',
    languages: { 'en-MY': '/work', 'x-default': '/work' },
  },
}

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: "EDT Portfolio — Immersive Experience Case Studies",
  url: `${SITE_URL}/work`,
  description:
    "EDT's portfolio of immersive AR, VR, MR, AI avatar, projection mapping and interactive installation projects across Malaysia and Southeast Asia.",
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#organization` },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
  ],
}

export default function WorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* HERO */}
      <section className="bg-edt-black pt-20 pb-24 lg:pt-28 lg:pb-32 border-b border-white/10 pixel-grid">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <span className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-edt-blue mb-4 block">
            Portfolio
          </span>
          <h1 className="display-lg text-white max-w-[700px] mb-6">Our Work.</h1>
          <p className="font-sans text-[17px] text-edt-grey leading-relaxed max-w-[520px]">
            50+ projects. 12 countries. Unforgettable experiences. Explore what we&apos;ve built — and
            what we can build for you.
          </p>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-edt-blue py-10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { n: '50+', l: 'Projects' },
              { n: '12', l: 'Countries' },
              { n: '93%', l: 'Satisfaction Rate' },
              { n: '3', l: 'National Awards' },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-display text-white text-4xl lg:text-5xl leading-none mb-1">{s.n}</div>
                <p className="font-sans text-[12px] font-semibold tracking-widest uppercase text-white/70">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WorkGrid />

      {/* CTA */}
      <section className="bg-edt-blue py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="display-md text-white mb-2">Ready to add your project to this list?</h2>
            <p className="font-sans text-[15px] text-white/80">Tell us about your brief.</p>
          </div>
          <Link href="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-edt-blue flex-shrink-0">
            Start a Project →
          </Link>
        </div>
      </section>
    </>
  )
}
