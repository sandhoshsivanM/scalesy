import { Link } from 'react-router-dom';
import { featuredWork, collaborative, collaborativeNote } from '@/data/work';
import type { WorkProject } from '@/data/types';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { useCursor } from '@/providers/CursorProvider';

interface GalleryProps {
  index?: string;
}

/**
 * Case studies as a card grid.
 *
 * This replaced a GSAP horizontal filmstrip. Two reasons: the client asked for
 * the grid treatment, and the filmstrip was image-led — but the portfolio's
 * only client imagery is low-res Instagram screenshots, so there are no images
 * to lead with. Metric-led cards carry the real results instead, and dropping
 * the ScrollTrigger scrub removes the horizontal-scroll accessibility problem
 * along with it.
 */
export function SelectedWorkGallery({ index = '07' }: GalleryProps) {
  const { setCursor } = useCursor();

  return (
    <section className="section" id="work" aria-labelledby="work-label">
      <div className="wrap">
        <div className="band__head">
          <Reveal>
            <Eyebrow index={index} id="work-label">
              Case Studies
            </Eyebrow>
          </Reveal>
          <Reveal as="h2" className="band__title" delay={80}>
            Real Brands. Real Growth.
          </Reveal>
          <Reveal as="p" className="band__lead" delay={140}>
            A look at the work behind the results — across fashion, food, and education.
          </Reveal>
        </div>

        <div className="card-grid card-grid--2">
          {featuredWork.map((p, i) => (
            <Reveal delay={160 + i * 70} key={p.slug}>
              <CaseCard p={p} onCursor={setCursor} />
            </Reveal>
          ))}
        </div>

        <Reveal className="work-gallery__more" delay={420}>
          <Link to="/work" className="cta">
            <span>View all case studies</span>
            <span className="cta__arrow" aria-hidden="true">
              →
            </span>
            <span className="cta__bar" />
          </Link>
        </Reveal>

        <div className="band__head collab__head">
          <Reveal as="h3" className="band__title" delay={80}>
            Collaborative Work With Established Brands
          </Reveal>
          <Reveal as="p" className="band__lead" delay={120}>
            Content &amp; production work delivered alongside agency partners.
          </Reveal>
        </div>

        <div className="card-grid card-grid--3">
          {collaborative.map((b, i) => (
            <Reveal className="card card--pad-lg" delay={160 + i * 70} key={b.name}>
              <p className="collab__name">{b.name}</p>
              <p className="card__body">{b.detail}</p>
              <p className="collab__followers">{b.followers}</p>
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="collab__note" delay={340}>
          {collaborativeNote}
        </Reveal>
      </div>
    </section>
  );
}

function CaseCard({
  p,
  onCursor,
}: {
  p: WorkProject;
  onCursor: (m: 'view' | 'default', label?: string) => void;
}) {
  return (
    <Link
      to={`/work/${p.slug}`}
      className="card card--pad-lg case-card"
      aria-label={`View case study: ${p.name}`}
      onMouseEnter={() => onCursor('view', 'View')}
      onMouseLeave={() => onCursor('default')}
    >
      <div className="case-card__top">
        <span className="chip chip--gold">{p.industry}</span>
        <span className="card__body">{p.location}</span>
      </div>

      <h3 className="case-card__name">{p.name}</h3>

      <div>
        <p className="case-card__metric">{p.metric}</p>
        <p className="case-card__metric-label">{p.metricLabel}</p>
      </div>

      <p className="card__body">{p.excerpt}</p>

      <div className="case-card__foot">
        <span className="card__body">{p.services.join(' · ')}</span>
        <span className="case-card__arrow" aria-hidden="true">
          →
        </span>
      </div>
    </Link>
  );
}
