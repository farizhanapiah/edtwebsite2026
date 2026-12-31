import CaseStudyPage, { caseStudyMetadata, type CaseStudy } from '@/components/CaseStudyPage'

const cs: CaseStudy = {
  slug: 'u-mobile-terbang',
  name: 'TERBANG Rally Game',
  client: 'U Mobile',
  badge: 'Brand Activation',
  headline: "A Rally Game in the Flying Sikh's Seat, Built in Two Weeks.",
  intro: 'U Mobile wanted to honour rally champion Karamjit Singh, “The Flying Sikh”, alongside the release of the film TERBANG. We put the public in his seat.',
  metaTitle: 'U Mobile TERBANG Case Study | Rally Game Brand Activation',
  metaDescription: 'How EDT built a racing rig and browser-based rally game for U Mobile and the film TERBANG in two weeks. 2,984 races finished in Kuala Lumpur.',
  facts: [
    { label: 'Client', value: 'U Mobile' },
    { label: 'Category', value: 'Brand Activation · Racing Game' },
    { label: 'Technology', value: 'Browser-based 3D game · Steering wheel rig · QR photo' },
    { label: 'Venue', value: 'Bangunan Sultan Abdul Aziz, Kuala Lumpur · 2026' },
  ],
  video: { id: 'qrjOlbzd8rQ', uploadDate: '2026-12-01' },
  results: [
    { value: '2,984', label: 'Races finished' },
    { value: '2 weeks', label: 'From brief to build' },
    { value: '1', label: 'Racing rig, one clear goal' },
    { value: 'QR', label: 'Photo to take home' },
  ],
  challenge: {
    heading: 'Two Weeks, One Goal',
    paragraphs: [
      'The film TERBANG tells a Malaysian motorsport story. U Mobile’s activation had to be ready in two weeks.',
      'A timeline that short only works when the goal is clear. Ours was one line: put people in his seat.',
    ],
  },
  solution: {
    heading: 'A Rally Stage in a Browser',
    paragraphs: [
      'We built a racing rig with a steering wheel, and a rally game with dirt roads, jumps and a live speedometer. The whole game runs in a web browser.',
      'Squash legend Nicol David took a lap. Then the Flying Sikh himself took the wheel.',
    ],
  },
  steps: [
    { title: 'Take the seat', text: 'Players sit in the racing rig and grip the wheel.' },
    { title: 'Race the stage', text: 'They drive a dirt rally stage, with jumps along the way.' },
    { title: 'See the score', text: 'Race time and jump distance count towards the score.' },
    { title: 'Take it home', text: 'A QR code sends the racer’s photo to their phone.' },
  ],
  gallery: [
    'A player steers the U Mobile TERBANG rally game with a racing wheel, at 165 km/h on a dirt track',
    'The TERBANG racing rig and rally game on-ground at Bangunan Sultan Abdul Aziz, Kuala Lumpur',
  ],
  related: [
    { label: 'Interactive Installations', href: '/services/interactive-installations' },
    { label: 'Corporate Events', href: '/industries/corporate-events' },
    { label: 'FamilyMart Oden Rush', href: '/work/familymart-oden-rush' },
  ],
  cta: {
    heading: 'Got a Launch Coming Up?',
    text: 'Agency or activation partner? We build the game, the hardware and the data capture, and run it on-ground with your team.',
  },
}

export const metadata = caseStudyMetadata(cs)

export default function Page() {
  return <CaseStudyPage cs={cs} />
}
