import { Link } from 'react-router-dom';
import { services } from '@/data/services';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { useCursor } from '@/providers/CursorProvider';

/**
 * Services as a 3x2 card grid — the layout the client asked for. Each card is
 * a link to /contact, so `a.card` picks up the hover lift and gold border.
 */
export function FeaturedServices({ index = '04' }: { index?: string }) {
  const { setCursor } = useCursor();
  return (
    <section className="section services" id="services" aria-labelledby="services-label">
      <div className="wrap">
        <div className="band__head">
          <Reveal>
            <Eyebrow index={index} id="services-label">
              What We Do
            </Eyebrow>
          </Reveal>
          <Reveal as="h2" className="band__title" delay={80}>
            Services Built For Real Growth
          </Reveal>
          <Reveal as="p" className="band__lead" delay={140}>
            Six disciplines, run as one funnel — awareness through to sales.
          </Reveal>
        </div>

        <div className="card-grid card-grid--3">
          {services.map((s, i) => (
            <Reveal delay={160 + i * 60} key={s.title}>
              <Link
                to="/contact"
                className="card card--pad-lg service-card"
                onMouseEnter={() => setCursor('view', 'Enquire')}
                onMouseLeave={() => setCursor('default')}
              >
                <span className="card__icon">
                  <Icon name={s.icon} />
                </span>
                <span className="card__n card__n--sm">{`0${i + 1}`}</span>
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
