import CaseStudyPage, { caseStudyMetadata, type CaseStudy } from '@/components/CaseStudyPage'

const cs: CaseStudy = {
  slug: 'ijm-road-safety-vr',
  name: 'Road Safety VR',
  client: 'IJM Toll Division',
  badge: 'VR Training',
  headline: 'Crash Here, So You Never Crash Out There.',
  intro: "A VR road-safety module that puts young motorcyclists on IJM's own highways, where they can make the mistakes that would cost a life on the real road.",
  metaTitle: 'IJM Road Safety VR Case Study | Motorcycle Safety Training',
  metaDescription: 'How EDT built a Meta Quest 3 road-safety module for IJM Toll Division that trains young motorcyclists on the LEKAS, Besraya and NPE highways.',
  facts: [
    { label: 'Client', value: 'IJM Toll Division' },
    { label: 'Category', value: 'VR Training · Road Safety' },
    { label: 'Technology', value: 'Meta Quest 3 · Live casting to TV' },
    { label: 'Launched', value: '8 September 2026 · Smart Highway Traffic Control Centre' },
  ],
  video: { id: '0Ie5LJEsSP0', uploadDate: '2026-11-27' },
  results: [
    { value: '3', label: 'Real highways recreated' },
    { value: '9', label: 'Scenes in one ride' },
    { value: '12–15 min', label: 'Per rider, start to finish' },
    { value: '0', label: 'Real-world risk' },
  ],
  challenge: {
    heading: 'Posters Only Go So Far',
    paragraphs: [
      'Motorcyclists make up 70% of road deaths in Malaysia. IJM Toll Division runs three highways that young riders use, and wanted a safety programme that changes how they ride.',
      'Telling riders to slow down is easy to ignore. Feeling what happens when they don’t is much harder to forget.',
    ],
  },
  solution: {
    heading: 'Their Roads, In a Headset',
    paragraphs: [
      'We recreated stretches of LEKAS, Besraya and NPE for Meta Quest 3, so riders recognise the road they’re on. They hold the controllers like handlebars, twist to accelerate and squeeze to brake.',
      'The whole module is in Bahasa Malaysia. The headset view is cast to a TV, so a full classroom sees what the rider sees.',
    ],
  },
  steps: [
    { title: 'Check the gear', text: 'Riders inspect the bike and buckle the helmet before setting off.' },
    { title: 'Handle the rain', text: 'They slow down, wipe the visor, hold the left lane and find shelter.' },
    { title: 'Manage the speed', text: 'They keep a safe gap behind traffic and brake on cue.' },
    { title: 'See the consequence', text: 'They experience a high-speed crash and its causes, then take a quiz.' },
  ],
  gallery: [
    'Rider’s view in the IJM Road Safety VR module, approaching a van on the highway at speed',
    'Closing message in the IJM VR module reminding riders in Bahasa Malaysia that family is waiting at home',
  ],
  related: [
    { label: 'AR / VR / MR Development', href: '/services/ar-vr-mr-development' },
    { label: 'Education & Training', href: '/industries/education' },
    { label: 'MetaHRise for MCMC', href: '/work/metahrise' },
  ],
  cta: {
    heading: 'Need Training That Sticks?',
    text: 'We build VR modules around your real sites, equipment and risks.',
  },
}

export const metadata = caseStudyMetadata(cs)

export default function Page() {
  return <CaseStudyPage cs={cs} />
}
