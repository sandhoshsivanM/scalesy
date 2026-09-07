import { Seo } from '@/components/Seo';
import { breadcrumbSchema } from '@/lib/schema';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { SplitTextReveal } from '@/components/ui/SplitTextReveal';
import { TickedRule } from '@/components/ui/TickedRule';
import { Studio } from '@/sections/Studio';
import { Founder } from '@/sections/Founder';
import { WhyNow } from '@/sections/WhyNow';
import { FaqCta } from '@/sections/FaqCta';

/**
 * /about — composed entirely from sections that already existed unrendered, so
 * nothing here is newly written.
 *
 * Studio, Founder and WhyNow are used because all three are sourced: studio.ts
 * and founder.ts cite the business portfolio, and whyNow.ts is verbatim from
 * it. System and Engagement are NOT used, despite also sitting unrendered —
 * README.md records that their copy is placeholder, and system.ts lists
 * capabilities (positioning, brand architecture, naming) that are not services
 * Scalesy sells. Shipping either would put invented claims on the site.
 *
 * This also gives the nav's "About" a real page; it previously pointed at the
 * homepage #why anchor.
 */
export default function About() {
  return (
    <>
      <Seo
        title="About Scalesy — Growth Marketing in Chennai"
        description="Why Scalesy exists, who runs it, and how we work. A founder-led growth marketing firm in Chennai taking on a small number of brands at a time."
        path="/about"
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />
      <header className="page-head wrap">
        <Reveal>
          <Eyebrow index="—">About</Eyebrow>
        </Reveal>
        <SplitTextReveal
          as="h1"
          className="page-head__title"
          lines={['Posting content', 'isn’t a strategy.']}
        />
        <Reveal as="p" className="page-head__lead measure" delay={160}>
          Scalesy exists to close the gap between activity and growth — a funnel with clear goals,
          the right message, to the right audience, at the right stage.
        </Reveal>
        <TickedRule className="page-head__rule" />
      </header>

      <Studio index="—" />
      <Founder />
      <WhyNow />
      <FaqCta />
    </>
  );
}
