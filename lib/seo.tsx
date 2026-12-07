import { site } from './site'
import { services, type Service } from './services'

/** True while the site is served from the private review host. Search engines are kept out until launch. */
export const isReview = new URL(site.url).hostname.includes('review')

const areaServed = site.towns.map((name) => ({ '@type': 'City', name, containedInPlace: { '@type': 'State', name: 'Ontario' } }))

const provider = { '@type': 'HomeAndConstructionBusiness', '@id': `${site.url}/#business`, name: site.name, url: site.url }

/**
 * The business as Google's local results read it: a service-area contractor
 * with a phone, an email, the towns it serves and the services it offers.
 * No street address is published, which is how a service-area business should appear.
 */
export function businessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.tel,
    email: site.email,
    image: `${site.url}/work/hero-dusk.png`,
    logo: `${site.url}/icon.svg`,
    areaServed,
    knowsAbout: services.map((s) => s.name),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Exterior construction services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, description: s.line, url: `${site.url}/services/${s.slug}/` },
      })),
    },
  }
}

export function serviceJsonLd(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.line,
    url: `${site.url}/services/${service.slug}/`,
    image: `${site.url}${service.img.src}`,
    provider,
    areaServed,
  }
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: `${site.url}${t.path}` })),
  }
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
