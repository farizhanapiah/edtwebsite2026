import YouTubeEmbed from '@/components/YouTubeEmbed'
import { jsonLd } from '@/lib/schema'

type ProductVideoProps = {
  videoId: string
  /** Upload date on YouTube, YYYY-MM-DD. */
  uploadDate: string
  title: string
  label: string
  heading: string
  text: string
}

/** Full-width video section for product pages, with VideoObject schema for Google. */
export default function ProductVideo({ videoId, uploadDate, title, label, heading, text }: ProductVideoProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: title,
    description: text,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    uploadDate,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
  }
  return (
    <section className="bg-edt-black py-20 lg:py-28 border-b border-white/10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <span className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-edt-blue mb-4 block">
          {label}
        </span>
        <h2 className="display-md text-white max-w-[720px] mb-6">{heading}</h2>
        <p className="font-sans text-[16px] text-white/70 leading-relaxed max-w-[640px] mb-10">{text}</p>
        <YouTubeEmbed videoId={videoId} title={title} />
      </div>
    </section>
  )
}
