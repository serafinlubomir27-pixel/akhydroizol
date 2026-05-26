const BUSINESS_NAME = 'AK Hydroizol'
const TELEPHONE = '+421900000000'
const URL = 'https://akhydroizol.sk'
const REGIONS = ['Topoľčany', 'Partizánske', 'Bánovce nad Bebravou', 'Trenčín', 'Nitra']

export function buildLocalBusiness() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS_NAME,
    url: URL,
    telephone: TELEPHONE,
    email: 'info@akhydroizol.sk',
    description: 'Podrezávanie domov a hydroizolácia základov existujúcich stavieb. 20 rokov skúseností, 10-ročná záruka.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Topoľčany',
      addressRegion: 'Nitra',
      addressCountry: 'SK',
    },
    areaServed: REGIONS.map((r) => ({ '@type': 'City', name: r })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '18:00',
      },
    ],
    priceRange: '€€',
  }
}

export function buildFAQPage(faqs: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
}

export function buildHowTo() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Ako prebieha podrezávanie domu',
    description: 'Proces podrezávania domu od konzultácie po odovzdanie s 10-ročnou zárukou.',
    totalTime: 'P3D',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Bezplatná konzultácia',
        text: 'Kontaktujte nás telefonicky alebo cez formulár. Do 24 hodín dohodneme obhliadku.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Obhliadka a meranie',
        text: 'Technická obhliadka na mieste, meranie rozsahu vlhkosti, cenová ponuka.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Realizácia podrezávania',
        text: 'Diamantovým lanom prerežeme murivo a vložíme hydroizolačnú fóliu. Trvá 1–3 dni.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Odovzdanie s 10-ročnou zárukou',
        text: 'Prácu odovzdáme s písomnou zárukou na 10 rokov.',
      },
    ],
  }
}

export function buildService() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Podrezávanie domov a hydroizolácia základov',
    description: 'Mechanická metóda dodatočnej hydroizolácie existujúcich stavieb pomocou diamantového lana.',
    provider: { '@type': 'LocalBusiness', name: BUSINESS_NAME, url: URL },
    areaServed: REGIONS.map((r) => ({ '@type': 'City', name: r })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Hydroizolačné služby',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Podrezávanie domu' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Hydroizolácia pivnice' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sanácia vlhkých stien' } },
      ],
    },
  }
}
