import { Tagline } from '@/components/ui/Tagline';
import { SplitTextReveal } from '@/components/ui/SplitTextReveal';
import { Reveal } from '@/components/ui/Reveal';
import { TickedRule } from '@/components/ui/TickedRule';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { HeroArtwork } from '@/components/graphics/HeroArtwork';
import { contact } from '@/data/contact';
import { asset } from '@/lib/paths';

// Capability pills, from the portfolio's stated funnel.
const pills = ['Strategy-first', 'Full funnel: Awareness → Leads → Sales', 'Transparent reporting'];

export function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="wrap hero__inner">
        <div className="hero__lead">
          <Reveal className="hero__eyebrow">
            <Tagline align="start" />
          </Reveal>

          <SplitTextReveal
            as="h1"
            className="hero__headline"
            lines={['Growth Marketing,', 'Built to Scale.']}
          />

          <Reveal as="p" className="hero__sub measure" delay={200}>
            We build data-driven marketing systems that generate qualified leads, grow real
            audiences, and turn attention into revenue — so you can scale with confidence.
          </Reveal>

          <Reveal as="ul" className="hero__pills" delay={280}>
            {pills.map((p) => (
              <li className="pill" key={p}>
                {p}
              </li>
            ))}
          </Reveal>

          <Reveal className="hero__actions" delay={340}>
            <MagneticButton to="/contact" className="btn" cursorLabel="Book">
              Book a Free Strategy Call{' '}
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </MagneticButton>
            {/* Native anchor, not MagneticButton — this is a file download, not
                a route. asset() keeps it correct under the /scalesy base path. */}
            <a
              href={asset('/portfolio/scalesy-business-portfolio.pdf')}
              className="btn btn--ghost"
              target="_blank"
              rel="noopener"
            >
              Download Portfolio
            </a>
          </Reveal>

          <Reveal className="hero__meta" delay={400}>
            <span>{contact.descriptor}</span>
            <span>{contact.location}</span>
          </Reveal>
        </div>

        <Reveal className="hero__art-wrap" delay={160}>
          <HeroArtwork />
        </Reveal>
      </div>

      <div className="wrap hero__foot">
        <TickedRule className="hero__rule" />
        <a href="#why" className="hero__scroll" aria-label="Scroll to explore">
          <span>Scroll</span>
          <span className="hero__scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
