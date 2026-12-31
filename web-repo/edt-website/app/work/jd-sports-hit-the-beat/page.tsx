import CaseStudyPage, { caseStudyMetadata, type CaseStudy } from '@/components/CaseStudyPage'

const cs: CaseStudy = {
  slug: 'jd-sports-hit-the-beat',
  name: 'Hit the Beat',
  client: 'JD Sports',
  badge: 'Brand Activation',
  headline: 'A Real Arcade Rhythm Game, With Buttons You Can Slam.',
  intro: "For JD Sports' 10th anniversary, we built an arcade rhythm game with physical buttons. It drew more than 4,000 players in one weekend, and every one of them was registered.",
  metaTitle: 'JD Sports Hit the Beat Case Study | Arcade Game Activation',
  metaDescription: "How EDT built Hit the Beat, an arcade rhythm game with physical buttons for JD Sports' 10th anniversary. 4,000+ registered players in one weekend.",
  facts: [
    { label: 'Client', value: 'JD Sports Malaysia' },
    { label: 'Category', value: 'Brand Activation · Arcade Game' },
    { label: 'Technology', value: 'Custom physical buttons · QR registration · CRM capture' },
    { label: 'Venue', value: 'Sunway Pyramid · July 2026' },
  ],
  video: { id: 'CBUntBSw_TI', uploadDate: '2026-10-11' },
  results: [
    { value: '4,000+', label: 'Players' },
    { value: '1', label: 'Weekend' },
    { value: '100%', label: 'Of players registered' },
    { value: 'CRM', label: 'Player data sent straight in' },
  ],
  challenge: {
    heading: 'A Party That Pays Back',
    paragraphs: [
      'JD Sports was marking ten years with a public pop-up. The game needed the energy of an arcade, and enough speed to serve a mall crowd.',
      'It also had to leave the brand with something after the weekend: a list of real players it could talk to again.',
    ],
  },
  solution: {
    heading: 'Arcade Hardware, Clean Data',
    paragraphs: [
      'We built Hit the Beat from scratch, with a custom button console that lights up as people play. Players hit the buttons in time with the music, and top players walked away with prizes.',
      'Registration was part of the game. Visitors signed up by QR before playing, and their details went straight into the CRM.',
    ],
  },
  steps: [
    { title: 'Scan to register', text: 'Visitors scan a QR code and sign up on their phone.' },
    { title: 'Step up', text: 'A countdown starts and the console lights up.' },
    { title: 'Hit the beat', text: 'Players hit the physical buttons in time with the music.' },
    { title: 'Win a prize', text: 'The score decides the prize.' },
  ],
  gallery: [
    'The JD Sports 10th anniversary pop-up and mascot at the mall, home of the Hit the Beat game',
    'A player presses the light-up buttons on the custom Hit the Beat arcade console',
  ],
  related: [
    { label: 'Interactive Installations', href: '/services/interactive-installations' },
    { label: 'Why gamified activations work', href: '/blog/why-gamified-brand-activations-beat-traditional-event-booths' },
    { label: 'U Mobile TERBANG Rally Game', href: '/work/u-mobile-terbang' },
  ],
  cta: {
    heading: 'Turn Your Crowd Into Contacts',
    text: 'Agency or activation partner? We build the game, the hardware and the data capture, and run it on-ground with your team.',
  },
}

export const metadata = caseStudyMetadata(cs)

export default function Page() {
  return <CaseStudyPage cs={cs} />
}
