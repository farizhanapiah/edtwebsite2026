import CaseStudyPage, { caseStudyMetadata, type CaseStudy } from '@/components/CaseStudyPage'

const cs: CaseStudy = {
  slug: 'familymart-oden-rush',
  name: 'Oden Rush',
  client: 'FamilyMart',
  badge: 'Brand Activation',
  headline: 'A Catch Game, Designed Down to the Last Fish Ball.',
  intro: "For FamilyMart's 10th anniversary at Sunway Pyramid, we turned its oden counter into a 45-second touchscreen game. People played it 6,847 times in five days.",
  metaTitle: 'FamilyMart Oden Rush Case Study | Branded Touchscreen Game',
  metaDescription: "How EDT built Oden Rush, a branded touchscreen catch game for FamilyMart's 10th anniversary at Sunway Pyramid. 6,847 games played in 5 days.",
  facts: [
    { label: 'Client', value: 'FamilyMart Malaysia' },
    { label: 'Category', value: 'Brand Activation · Touchscreen Game' },
    { label: 'Technology', value: 'Two 75-inch portrait touchscreens · QR score card' },
    { label: 'Venue', value: 'Sunway Pyramid · November 2026' },
  ],
  video: { id: 'bLW1O1tA-SQ', uploadDate: '2026-12-06' },
  results: [
    { value: '6,847', label: 'Games played' },
    { value: '5 days', label: 'At Sunway Pyramid' },
    { value: '45 sec', label: 'Per round' },
    { value: 'Top 3', label: 'Won prizes every day' },
  ],
  challenge: {
    heading: 'Make the Menu Playable',
    paragraphs: [
      'FamilyMart was celebrating ten years with a roadshow in a busy mall concourse. The game had to stop shoppers, be understood in seconds and keep the queue moving.',
      'It also had to look like FamilyMart, not like a stock game with a logo added.',
    ],
  },
  solution: {
    heading: 'Every Ingredient, Drawn to Order',
    paragraphs: [
      'Players slide an Oden FAMee cup along the bottom of the screen to catch falling oden and dodge the bomb. They pick from five soups first, from Laksa Kahwin to Tom Yum.',
      'We drew every ingredient for FamilyMart, and each round ends on a FamilyMart-style receipt of everything caught. Two screens share one leaderboard, and the game keeps running if the internet drops.',
    ],
  },
  steps: [
    { title: 'Pick a soup', text: 'Tap to start, then choose one of five FamilyMart soups.' },
    { title: 'Catch the oden', text: 'Slide the cup for 45 seconds. The golden fish ball doubles your points.' },
    { title: 'Get the receipt', text: 'The score prints on screen like a FamilyMart receipt.' },
    { title: 'Scan and share', text: 'A QR code opens a score card on the phone, with no app needed.' },
  ],
  gallery: [
    'Shoppers playing Oden Rush on 75-inch touchscreens at the FamilyMart anniversary event in Sunway Pyramid',
    'Oden ingredients illustrated for the FamilyMart Oden Rush game, including fish ball, egg, daikon and chikuwa',
  ],
  related: [
    { label: 'Interactive Installations', href: '/services/interactive-installations' },
    { label: 'Retail & Malls', href: '/industries/retail-malls' },
    { label: 'JD Sports Hit the Beat', href: '/work/jd-sports-hit-the-beat' },
  ],
  cta: {
    heading: 'Want a Game That Looks Like Your Brand?',
    text: 'Agency or activation partner? We build the game, the hardware and the data capture, and run it on-ground with your team.',
  },
}

export const metadata = caseStudyMetadata(cs)

export default function Page() {
  return <CaseStudyPage cs={cs} />
}
