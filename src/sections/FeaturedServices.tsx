import { Link } from 'react-router-dom';
import { services } from '@/data/services';
import { sections } from '@/data/sections';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { track } from '@/lib/analytics';

/**
 * Six service cards in a 3x2 grid with a centred heading. Six-across in one
 * row was tried first (the reference image shows that) but at 1440px it left
 * ~175px of text per card, which turned every summary into a narrow ragged
 * column. 3x2 is also the shape specified in the brief.
 *
 * Each card links to /contact, so `a.card` picks up the hover lift and gold
 * border. The reference's six cards include AI Automation, Landing Pages and
 * Analytics & Reporting, none of which are in services.ts — the six real
 * services fill the grid instead.
 */
export function FeaturedServices() {
  return (
    <section className="section services" id="services" aria-labelledby="services-label">
      <div className="wrap">
        <div className="band__head band__head--center">
          <Reveal>
            <Eyebrow id="services-label" align="center" tone="accent">
              {sections.services.eyebrow}
            </Eyebrow>
          </Reveal>
          <Reveal as="h2" className="band__title" delay={80}>
            {sections.services.title}
          </Reveal>
          <Reveal as="p" className="band__lead" delay={140}>
            {sections.services.lead}
          </Reveal>
        </div>

        <div className="card-grid card-grid--3">
          {services.map((s, i) => (
            <Reveal delay={160 + i * 60} key={s.title}>
              {/* Each card now goes to its own page rather than dumping every
                  click on /contact. `service` in the event tells you which
                  discipline people are actually shopping for. */}
              <Link
                to={`/services/${s.slug}`}
                className="card card--pad-lg service-card"
                onClick={() => track('cta_click', { location: 'service_card', service: s.title })}
              >
                <span className="card__icon card__icon--tint">
                  <Icon name={s.icon} />
                </span>
                <h3 className="card__title">{s.title}</h3>
                <p className="card__body">{s.summary}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
