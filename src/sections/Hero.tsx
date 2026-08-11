import { SplitTextReveal } from '@/components/ui/SplitTextReveal';
import { Reveal } from '@/components/ui/Reveal';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { AvatarStack } from '@/components/ui/AvatarStack';
import { HeroDashboard } from '@/components/graphics/HeroDashboard';
import { clients } from '@/data/clients';

export function Hero() {
  return (
    <section className="hero hero--ink on-ink" aria-label="Introduction">
      <div className="wrap hero__inner">
        {/* Exactly the reference's hero: headline, sub-copy, two CTAs, trust
            strip. The brand tagline lockup and the descriptor/location meta
            block that used to sit here have no analogue in it — the tagline is
            in the footer, and the portfolio PDF is linked there too. */}
        <div className="hero__lead">
          <SplitTextReveal
            as="h1"
            className="hero__headline"
            lines={['AI-Powered', 'Growth Systems That', 'Scale Your Business.']}
            accentFrom={2}
          />

          <Reveal as="p" className="hero__sub measure" delay={200}>
            We build data-driven marketing systems that generate qualified leads, automate
            follow-ups and increase conversions — so you can scale with confidence.
          </Reveal>

          <Reveal className="hero__actions" delay={280}>
            <MagneticButton to="/contact" className="btn">
              Book Free Strategy Call{' '}
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </MagneticButton>
            <MagneticButton to="/work" className="btn btn--ghost">
              View Case Studies
            </MagneticButton>
          </Reveal>

          {/* Monogram circles of the REAL client roster, and the real count.
              The reference's "+50" has no basis — clients.ts holds seven. */}
          <Reveal className="hero__trust" delay={340}>
            <div className="trust-strip">
              <span className="trust-strip__label">Trusted by ambitious brands</span>
              <div className="trust-strip__row">
                <AvatarStack names={clients} />
                <span className="trust-strip__note">
                  {clients.length} brands across fashion, food &amp; education
                </span>
              </div>
            </div>
          </Reveal>

        </div>

        <Reveal className="hero__art-wrap" delay={160}>
          <HeroDashboard />
        </Reveal>
      </div>
    </section>
  );
}
