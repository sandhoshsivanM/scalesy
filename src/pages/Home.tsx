import { Seo } from '@/components/Seo';
import { SITE_ORIGIN, asset } from '@/lib/paths';
import { contact } from '@/data/contact';
import { founder } from '@/data/founder';
import { Hero } from '@/sections/Hero';
import { ClientLogos } from '@/sections/ClientLogos';
import { Proof } from '@/sections/Proof';
import { FeaturedServices } from '@/sections/FeaturedServices';
import { GrowthSplit } from '@/sections/GrowthSplit';
import { SelectedWorkGallery } from '@/sections/SelectedWorkGallery';
import { Testimonials } from '@/sections/Testimonials';
import { FaqCta } from '@/sections/FaqCta';

// The homepage is the layout reference's section list, in its order, and
// nothing else:
//
//   Hero + dashboard → Trusted-by brands → Metrics → Services →
//   Why Scalesy | 5-Step Growth System → Case studies → Testimonials →
//   FAQ | Ready-to-scale CTA → Footer
//
// Removed because the reference has no slot for them. None of the content is
// lost — each still lives on its own route:
//   • Founder  → its copy is on /work and in the portfolio PDF
//   • Why Now  → its four reasons are now checklist items in the Why Scalesy
//                panel (src/data/partner.ts)
//   • Collaborative brands → /work
//   • Contact form → /contact, which the header and footer CTAs point at
//
// The section components themselves are kept in src/sections/ so nothing has
// to be rewritten if any of them is wanted back.

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Scalesy',
  url: `${SITE_ORIGIN}${asset('/')}`,
  logo: `${SITE_ORIGIN}${asset('/brand/scalesy-mark.png')}`,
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
  email: contact.email,
  telephone: contact.phoneHref,
  sameAs: [contact.instagram],
};

export default function Home() {
  return (
    <>
      <Seo
        title="SCALESY — Growth Marketing, Built to Scale."
        description="An AI-powered growth marketing firm in Chennai. Strategy-first, full-funnel campaigns across paid ads, SEO, content and organic growth."
        path="/"
        jsonLd={orgJsonLd}
      />
      <Hero />
      <ClientLogos />
      <Proof />
      <FeaturedServices />
      <GrowthSplit />
      <SelectedWorkGallery />
      <Testimonials />
      <FaqCta />
    </>
  );
}
