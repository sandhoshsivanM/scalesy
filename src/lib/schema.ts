// SCALESY — schema.org builders.
//
// One module so every page emits consistent structured data, and so the
// organisation entity is described once and referenced by @id everywhere else.
//
// What is deliberately NOT here, and why — the same standard the rest of the
// content holds itself to (see the provenance note in README.md):
//
//   • aggregateRating / review — there are no collected reviews. Marking up
//     ratings that do not exist is exactly the fabrication Google penalises,
//     and it would contradict testimonials.json being empty on purpose.
//   • priceRange — the FAQ says plainly that no minimum is published. Emitting
//     one would contradict the site's own answer.
//   • openingHours — never stated anywhere, and a single-founder studio does
//     not have counter hours.
//   • geo coordinates — the business has a city, not a published street
//     address. areaServed carries the same signal honestly.
//
// Add any of these the moment they become true, not before.
import { SITE_ORIGIN, asset } from './paths';
import { contact } from '@/data/contact';
import { founder } from '@/data/founder';
import { services } from '@/data/services';
import type { FaqItem } from '@/data/faq';

const url = (path = '/') => `${SITE_ORIGIN}${asset(path)}`;

/** Stable identity for the business, referenced by @id from other schemas. */
export const ORG_ID = `${url('/')}#organization`;

/**
 * ProfessionalService — a LocalBusiness subtype. This is what feeds the local
 * pack for "growth marketing agency in Chennai", which is the highest-intent
 * search this business can appear in.
 */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: 'Scalesy',
    url: url('/'),
    logo: url('/brand/scalesy-mark.png'),
    image: url('/brand/og-image.jpg'),
    slogan: contact.tagline,
    description:
      'An AI-powered growth marketing firm building strategy-first, full-funnel campaigns — awareness through to sales.',
    founder: {
      '@type': 'Person',
      name: founder.name,
      jobTitle: founder.role,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Chennai' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: services.map((s) => s.title),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Growth marketing services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.summary,
        },
      })),
    },
    email: contact.email,
    telephone: contact.phoneHref,
    sameAs: [contact.instagram],
  };
}

/**
 * FAQPage. Eligible for the expandable rich result, from content that already
 * exists in the sheet — the cheapest visibility win on the site.
 */
export function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

/** Breadcrumb trail. Pass site-relative paths; absolute URLs are built here. */
export function breadcrumbSchema(trail: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: url(crumb.path),
    })),
  };
}

/** One service, provided by the organisation and offered in its area. */
export function serviceSchema(service: { title: string; slug: string; summary: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    url: url(`/services/${service.slug}`),
    description: service.summary,
    serviceType: service.title,
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'City', name: 'Chennai' },
      { '@type': 'Country', name: 'India' },
    ],
  };
}

/** A case study, credited to the organisation that produced it. */
export function caseStudySchema(project: {
  name: string;
  slug: string;
  industry: string;
  year: string;
  excerpt: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    url: url(`/work/${project.slug}`),
    about: project.industry,
    dateCreated: project.year,
    description: project.excerpt,
    creator: { '@id': ORG_ID },
  };
}
