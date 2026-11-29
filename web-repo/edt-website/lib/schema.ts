import { SITE_URL } from '@/lib/seo'
export const ORGANIZATION_ID = `${SITE_URL}/#organization`

// Logo used for Organization.logo and BlogPosting.publisher.logo.
export const ORGANIZATION_LOGO = {
  '@type': 'ImageObject',
  url: `${SITE_URL}/favicon/web-app-manifest-512x512.png`,
  width: 512,
  height: 512,
}

// Site-wide Organization, rendered once in the root layout. Other schemas
// point at it by '@id' instead of repeating it.
export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Experiential Design Team (EDT)',
  alternateName: 'EDT',
  legalName: 'Adticles Sdn Bhd',
  url: SITE_URL,
  logo: ORGANIZATION_LOGO,
  image: ORGANIZATION_LOGO.url,
  description:
    "Malaysia's leading creative technology studio specializing in AR, VR, MR, AI avatars, projection mapping, and immersive digital experiences.",
  foundingLocation: { '@type': 'Place', name: 'Kuala Lumpur, Malaysia' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'A-3-13 Centrio Pantai Hillpark, Jalan Pantai Murni',
    addressLocality: 'Kuala Lumpur',
    addressRegion: 'WP Kuala Lumpur',
    postalCode: '59200',
    addressCountry: 'MY',
  },
  telephone: '+60364115361',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+60364115361',
    contactType: 'sales',
    url: `${SITE_URL}/contact`,
    areaServed: ['MY', 'SG', 'QA', 'AE', 'HK'],
    availableLanguage: ['English', 'Malay'],
  },
  // Official profiles (same links as the site footer).
  sameAs: [
    'https://www.instagram.com/weareedt/',
    'https://www.linkedin.com/company/31284467/',
    'https://www.youtube.com/@weareEDT',
  ],
  areaServed: ['Malaysia', 'Singapore', 'Qatar', 'Hong Kong', 'Southeast Asia'],
  knowsAbout: [
    'Augmented Reality',
    'Virtual Reality',
    'Mixed Reality',
    'AI Avatars',
    'Holographic Displays',
    'Projection Mapping',
    'Interactive Installations',
    'Virtual Production',
    'Experiential Marketing',
    'Immersive Events',
  ],
  award: [
    'Malaysia Management Initiative of the Year 2025',
    'Malaysia Excellence Awards 2024',
    'Malaysia Book of Records 2024',
  ],
}

// JSON for a <script type="application/ld+json">. Escapes "<" so text taken
// from uploaded posts can never close the script tag early.
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Experiential Design Team (EDT)',
  image: `${SITE_URL}/images/edt-office.jpg`,
  url: SITE_URL,
  telephone: '+60364115361',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'A-3-13 Centrio Pantai Hillpark, Jalan Pantai Murni',
    addressLocality: 'Kuala Lumpur',
    postalCode: '59200',
    addressCountry: 'MY',
  },
  priceRange: '$$$$',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
};

export const generateFAQSchema = (faqs: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

export const generateBreadcrumbSchema = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${SITE_URL}${item.url}`,
  })),
});
