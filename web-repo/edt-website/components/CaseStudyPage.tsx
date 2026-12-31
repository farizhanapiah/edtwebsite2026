import type { Metadata } from 'next'
import Link from 'next/link'
import YouTubeEmbed from '@/components/YouTubeEmbed'
import { SITE_URL } from '@/lib/seo'
import { ORGANIZATION_ID, jsonLd } from '@/lib/schema'

type LinkItem = { label: string; href: string }

export type CaseStudy = {
  /** Folder name under app/work and public/images. */
  slug: string
  /** Short project name for the breadcrumb and schema. */
  name: string
  client: string
  badge: string
  headline: string
  intro: string
  metaTitle: string
  metaDescription: string
  facts: { label: string; value: string }[]
  video: { id: string; uploadDate: string }
  results: { value: string; label: string }[]
  challenge: { heading: string; paragraphs: string[] }
  solution: { heading: string; paragraphs: string[] }
  steps: { title: string; text: string }[]
  /** Alt text for <slug>_gallery_01.jpg, _02.jpg and so on. */
  gallery: string[]
  related: LinkItem[]
  cta: { heading: string; text: string }
}

export function caseStudyMetadata(cs: CaseStudy): Metadata {
  const path = `/work/${cs.slug}`
  const image = `/images/${cs.slug}/${cs.slug}_thumb.jpg`
  return {
    title: cs.metaTitle,
    description: cs.metaDescription,
    alternates: { canonical: path, languages: { 'en-MY': path, 'x-default': path } },
    openGraph: {
      type: 'article',
      url: path,
      title: cs.metaTitle,
      description: cs.metaDescription,
      images: [{ url: image, width: 1280, height: 720, alt: `${cs.client} — ${cs.name}` }],
    },
    twitter: { card: 'summary_large_image', title: cs.metaTitle, description: cs.metaDescription, images: [image] },
  }
}

const label = 'font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-edt-blue mb-4 block'
const container = 'max-w-[1440px] mx-auto px-6 lg:px-20'

export default function CaseStudyPage({ cs }: { cs: CaseStudy }) {
  const url = `${SITE_URL}/work/${cs.slug}`
  const image = `${SITE_URL}/images/${cs.slug}/${cs.slug}_thumb.jpg`
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
        { '@type': 'ListItem', position: 3, name: cs.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: `${cs.name} — ${cs.client}`,
      url,
      description: cs.metaDescription,
      image,
      creator: { '@id': ORGANIZATION_ID },
      inLanguage: 'en-MY',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      dateCreated: '2026',
      video: {
        '@type': 'VideoObject',
        name: `${cs.name} — ${cs.client}`,
        description: cs.metaDescription,
        thumbnailUrl: image,
        uploadDate: cs.video.uploadDate,
        embedUrl: `https://www.youtube-nocookie.com/embed/${cs.video.id}`,
      },
    },
  ]

  return (
    <>
      {schemas.map((s) => (
        <script key={s['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(s) }} />
      ))}

      {/* HERO */}
      <section className="bg-edt-black pt-20 pb-16 lg:pt-28 lg:pb-20 border-b border-white/10 pixel-grid">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-edt-grey mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/work" className="hover:text-white transition-colors">Work</Link>
            <span>/</span>
            <span className="text-white">{cs.name}</span>
          </nav>
          <span className="edt-badge mb-4">{cs.badge}</span>
          <h1 className="display-lg text-white max-w-[900px] mb-6">{cs.headline}</h1>
          <p className="font-sans text-[17px] text-white/70 leading-relaxed max-w-[640px]">{cs.intro}</p>
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 mt-12">
            {cs.facts.map((f) => (
              <div key={f.label} className="bg-edt-black p-6">
                <dt className="font-sans text-[11px] font-semibold tracking-widest uppercase text-edt-blue mb-1">{f.label}</dt>
                <dd className="font-sans text-[14px] text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* VIDEO */}
      <section className="bg-edt-black py-16 border-b border-white/10">
        <div className={container}>
          <YouTubeEmbed videoId={cs.video.id} title={`${cs.client} — ${cs.name}`} />
        </div>
      </section>

      {/* RESULTS */}
      <section className="bg-edt-blue py-16">
        <div className={container}>
          <h2 className="font-sans text-[11px] font-semibold tracking-widest uppercase text-white/80 mb-8">In Numbers</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {cs.results.map((r) => (
              <div key={r.label} className="border border-white/20 p-6">
                <div className="font-display text-white text-2xl sm:text-3xl lg:text-5xl leading-none mb-2">{r.value}</div>
                <p className="font-sans text-[12px] font-semibold tracking-wider uppercase text-white/80">{r.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHALLENGE + SOLUTION */}
      <section className="bg-edt-black py-24 border-b border-white/10">
        <div className={`${container} grid grid-cols-1 lg:grid-cols-2 gap-16`}>
          {[{ tag: 'The Brief', ...cs.challenge }, { tag: 'What We Built', ...cs.solution }].map((b) => (
            <div key={b.tag}>
              <span className={label}>{b.tag}</span>
              <h2 className="display-md text-white mb-6">{b.heading}</h2>
              {b.paragraphs.map((p) => (
                <p key={p} className="font-sans text-[16px] text-white/70 leading-relaxed mb-4">{p}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* STEPS */}
      <section className="bg-surface py-20 border-b border-white/10">
        <div className={container}>
          <h2 className={label}>How It Works</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cs.steps.map((s, i) => (
              <li key={s.title} className="border border-white/10 p-6">
                <span className="font-display text-edt-blue text-2xl block mb-4">{i + 1}</span>
                <h3 className="font-sans text-[16px] font-semibold text-white mb-2">{s.title}</h3>
                <p className="font-sans text-[14px] text-white/70 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-edt-black py-16 border-b border-white/10">
        <div className={container}>
          <h2 className={label}>Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cs.gallery.map((alt, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={alt}
                src={`/images/${cs.slug}/${cs.slug}_gallery_0${i + 1}.jpg`}
                alt={alt}
                loading="lazy"
                className="w-full aspect-video object-cover border border-white/10"
              />
            ))}
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="bg-surface py-12 border-b border-white/10">
        <div className={`${container} flex flex-wrap items-center gap-x-8 gap-y-4`}>
          <span className="font-sans text-[13px] text-edt-grey">Related:</span>
          {cs.related.map((r) => (
            <Link key={r.href} href={r.href} className="btn-ghost">{r.label} →</Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-edt-blue py-20">
        <div className={`${container} flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8`}>
          <div className="max-w-[720px]">
            <h2 className="display-md text-white mb-3">{cs.cta.heading}</h2>
            <p className="font-sans text-[15px] text-white/90">{cs.cta.text}</p>
          </div>
          <Link href="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-edt-blue flex-shrink-0">
            Start a Project →
          </Link>
        </div>
      </section>
    </>
  )
}
