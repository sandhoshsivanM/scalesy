import { Seo } from '@/components/Seo';
import { SITE_ORIGIN, asset } from '@/lib/paths';
import { contact } from '@/data/contact';
import { founder } from '@/data/founder';
import { Hero } from '@/sections/Hero';
import { ClientLogos } from '@/sections/ClientLogos';
import { Proof } from '@/sections/Proof';
import { WhyScalesy } from '@/sections/WhyScalesy';
import { FeaturedServices } from '@/sections/FeaturedServices';
import { GrowthFramework } from '@/sections/GrowthFramework';
import { Founder } from '@/sections/Founder';
import { SelectedWorkGallery } from '@/sections/SelectedWorkGallery';
import { WhyNow } from '@/sections/WhyNow';
import { Testimonials } from '@/sections/Testimonials';
import { Faq } from '@/sections/Faq';
import { Contact } from '@/sections/Contact';

// Sections deliberately NOT on the homepage: Manifesto, System, BrandMoment,
// Engagement, InsightsList. Their copy was fictional placeholder and the
// layout reference has no analogue. The component files are kept in
// src/sections/ so nothing is lost if they're wanted back.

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
      <WhyScalesy index="03" />
      <FeaturedServices index="04" />
      <GrowthFramework index="05" />
      <Founder index="06" />
      <SelectedWorkGallery index="07" />
      <WhyNow index="08" />
      <Faq index="09" />
      <Testimonials index="10" />
      <Contact index="11" />
    </>
  );
}
