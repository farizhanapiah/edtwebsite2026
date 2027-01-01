import type { Metadata } from 'next'
import Link from 'next/link'
import ProductVideo from '@/components/ProductVideo'

const title = 'KITARIO | Team-Building Games for Your Meeting Room | Malaysia'
const description =
  'KITARIO is a facilitated team-building platform by EDT. Teams play on their phones and a big screen, and HR gets a report. In development: join the waitlist.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/products/kitario' },
  openGraph: {
    url: '/products/kitario',
    title,
    description,
    images: [{ url: '/images/products/kitario_thumb.jpg', width: 1376, height: 768, alt: 'KITARIO team-building concept visual' }],
  },
}

// UTM tags show in analytics how many visitors the main website sends to KITARIO.
const WAITLIST_URL =
  'https://kitario.weareedt.com/?utm_source=weareedt&utm_medium=website&utm_campaign=product_page#join'

const facts = [
  ['Status', 'In development — waitlist open'],
  ['Session Length', '2–3 hours, up to a 1–2 day programme'],
  ['Meeting Room', '10–40 people'],
  ['Hall or Training Room', '20–150 people'],
  ['Players Need', 'Their own phone, no app to install'],
  ['Room Needs', 'TV or projector, Wi-Fi or mobile data'],
]

const steps = [
  { title: 'Plan', text: 'Share your goals and hours, and get a day plan as a PDF.' },
  { title: 'Join', text: 'Your team scans a QR code and is placed into teams.' },
  { title: 'Play', text: 'A facilitator leads short games, with live scores on the big screen.' },
  { title: 'Report', text: 'A guided debrief ends the session, and HR gets a report within 24 hours.' },
]

const reportItems = [
  'Attendance for each participant',
  'Team results, and how they changed across rounds',
  'A debrief summary drafted with AI and approved by the facilitator',
  'Suggested topics for follow-up',
]

const audiences = [
  {
    title: 'Companies & HR Teams',
    text: 'A free demo in your own meeting room, led by a facilitator. You also see the report HR would receive.',
  },
  {
    title: 'Training Providers',
    text: 'A free trial for your facilitators: play a game, then try the facilitator console. You also get a say in which games we build next.',
  },
]

const label = 'font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-edt-blue mb-4 block'
const container = 'max-w-[1440px] mx-auto px-6 lg:px-20'
const body = 'font-sans text-[16px] text-white/70 leading-relaxed'

export default function KitarioPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-edt-black pt-20 pb-24 lg:pt-28 lg:pb-32 border-b border-white/10 pixel-grid">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-edt-grey mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <span>/</span>
            <span className="text-white">KITARIO</span>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="edt-badge mb-4">In Development</span>
              <h1 className="display-lg text-white mb-6">Team-Building in Your Meeting Room</h1>
              <p className="font-sans text-[17px] text-white/70 leading-relaxed max-w-[540px] mb-10">
                KITARIO is a set of facilitated team games, played on phones and a big screen. Everyone takes part, and HR gets a report on how the teams did.
              </p>
              <a href={WAITLIST_URL} target="_blank" rel="noopener" className="btn-primary">Join the Waitlist ↗</a>
            </div>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/products/kitario_thumb.jpg"
                alt="Concept visual of a team playing KITARIO on their phones around a meeting table, with the game on a TV"
                className="w-full aspect-video object-cover border border-white/10"
              />
              <figcaption className="font-sans text-[12px] text-edt-grey mt-3">Concept visual, not a real session.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* WHAT IT IS */}
      <section className="bg-surface py-20 lg:py-28 border-b border-white/10">
        <div className={`${container} grid grid-cols-1 lg:grid-cols-2 gap-16 items-start`}>
          <div>
            <span className={label}>What It Is</span>
            <h2 className="display-md text-white mb-8">Less Organising. More Taking Part.</h2>
            <p className={`${body} mb-6`}>
              Team-building often means a venue, transport and a full day out of the office. A few people lead, others sit back, and HR is left with photos but little insight.
            </p>
            <p className={body}>
              KITARIO brings the activity to you. Games last 5 to 20 minutes, every player has a part on their own phone, and a facilitator runs the room.
            </p>
          </div>
          <dl className="border border-white/10 p-8 space-y-4">
            {facts.map(([name, value]) => (
              <div key={name} className="flex justify-between items-start gap-4 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                <dt className="font-display text-[11px] uppercase tracking-[0.08em] text-edt-grey">{name}</dt>
                <dd className="font-sans text-[13px] text-white text-right max-w-[55%]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ProductVideo
        videoId="WUVeRcF5R5E"
        uploadDate="2026-11-08"
        title="KITARIO trailer: team-building games played on phones and a big screen"
        label="Trailer"
        heading="See How It Plays"
        text="A first look at the phone view, the big screen and the live leaderboard. Game names and visuals are still works in progress."
      />

      {/* HOW IT WORKS */}
      <section className="bg-surface py-20 lg:py-28 border-b border-white/10">
        <div className={container}>
          <span className={label}>How It Works</span>
          <h2 className="display-md text-white mb-12">Four Steps</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border border-white/10 p-6">
                <span className="font-display text-edt-blue text-2xl block mb-4">{i + 1}</span>
                <h3 className="font-sans text-[16px] font-semibold text-white mb-2">{s.title}</h3>
                <p className="font-sans text-[14px] text-white/70 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* HR REPORT */}
      <section className="bg-edt-black py-20 lg:py-28 border-b border-white/10">
        <div className={`${container} grid grid-cols-1 lg:grid-cols-2 gap-16 items-center`}>
          <div>
            <span className={label}>For HR</span>
            <h2 className="display-md text-white mb-6">A Report, Not Just Photos</h2>
            <p className={`${body} mb-8`}>
              The games record how teams play, so there are no surveys to chase. Game results are shown by team, never by individual.
            </p>
            <ul className="space-y-3">
              {reportItems.map((item) => (
                <li key={item} className="font-sans text-[15px] text-white border-l-2 border-edt-blue pl-4">{item}</li>
              ))}
            </ul>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/products/kitario_screens.jpg"
              alt="Concept visual of KITARIO on a phone, a tablet and a TV in a meeting room"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover border border-white/10"
            />
            <figcaption className="font-sans text-[12px] text-edt-grey mt-3">Concept visual, not a real session.</figcaption>
          </figure>
        </div>
      </section>

      {/* WAITLIST */}
      <section className="bg-surface py-20 lg:py-28 border-b border-white/10">
        <div className={container}>
          <span className={label}>The Waitlist</span>
          <h2 className="display-md text-white mb-12">Who Gets to Try It First</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {audiences.map((a) => (
              <div key={a.title} className="border border-white/10 p-8">
                <h3 className="font-sans text-[18px] font-semibold text-white mb-3">{a.title}</h3>
                <p className="font-sans text-[15px] text-white/70 leading-relaxed">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-edt-blue py-20">
        <div className={`${container} flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8`}>
          <div>
            <h2 className="display-md text-white mb-3">Be First in Line</h2>
            <p className="font-sans text-[15px] text-white/90">Joining is free. Demos and trials open in small batches, waitlist first.</p>
          </div>
          <a
            href={WAITLIST_URL}
            target="_blank"
            rel="noopener"
            className="btn-secondary border-white text-white hover:bg-white hover:text-edt-blue flex-shrink-0"
          >
            Join the Waitlist ↗
          </a>
        </div>
      </section>
    </>
  )
}
