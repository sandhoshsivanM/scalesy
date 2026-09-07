import { SplitTextReveal } from '@/components/ui/SplitTextReveal';
import { Reveal } from '@/components/ui/Reveal';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { AvatarStack } from '@/components/ui/AvatarStack';
import { HeroDashboard } from '@/components/graphics/HeroDashboard';
import { clients } from '@/data/clients';
import { hero } from '@/data/hero';
import { track } from '@/lib/analytics';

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
            lines={hero.headline}
            accentFrom={hero.accentFrom}
          />

          <Reveal as="p" className="hero__sub measure" delay={200}>
            {hero.subcopy}
          </Reveal>

          <Reveal className="hero__actions" delay={280}>
            <MagneticButton
              to="/contact"
              className="btn"
              onClick={() => track('cta_click', { location: 'hero_primary' })}
            >
              {hero.ctaPrimary}{' '}
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </MagneticButton>
            <MagneticButton
              to="/work"
              className="btn btn--ghost"
              onClick={() => track('cta_click', { location: 'hero_secondary' })}
            >
              {hero.ctaSecondary}
            </MagneticButton>
          </Reveal>

          {/* Monogram circles of the REAL client roster, and the real count.
              The reference's "+50" has no basis — clients.ts holds seven. */}
          <Reveal className="hero__trust" delay={340}>
            <div className="trust-strip">
              <span className="trust-strip__label">{hero.trustLabel}</span>
              <div className="trust-strip__row">
                <AvatarStack names={clients} />
                <span className="trust-strip__note">
                  {clients.length} {hero.trustNote}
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
