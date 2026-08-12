import { Link } from 'react-router-dom';
import { featuredWork } from '@/data/work';
import type { WorkProject } from '@/data/types';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { CaseSpark } from '@/components/graphics/CaseSpark';
import { sections } from '@/data/sections';

/**
 * "Real Results. Real Impact." — the reference's case-study band: an inset
 * panel, heading left with a "View All Case Studies" button right, then two
 * wide cards side by side.
 *
 * Each card splits internally — category chip, client name, one-line outcome
 * and metric tiles on the left; a bordered chart panel on the right — which is
 * the reference's card anatomy. Earlier this was a 2x2 of four cards with the
 * chart stacked underneath.
 *
 * Two cards, as in the reference. The other engagements are one click away on
 * /work, which is what the button is for.
 */
const SHOWN = 2;

export function SelectedWorkGallery() {
  return (
    <section className="section" id="work" aria-labelledby="work-label">
      <div className="wrap">
        <div className="case-band">
          <div className="case-band__head">
            <div className="band__head">
              <Reveal>
                <Eyebrow id="work-label">{sections.case_studies.eyebrow}</Eyebrow>
              </Reveal>
              <Reveal as="h2" className="band__title" delay={80}>
                {sections.case_studies.title}
              </Reveal>
            </div>

            <Reveal delay={140}>
              <Link to="/work" className="btn btn--ghost">
                View All Case Studies{' '}
                <span className="btn__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </Reveal>
          </div>

          <div className="card-grid card-grid--2">
            {featuredWork.slice(0, SHOWN).map((p, i) => (
              <Reveal delay={200 + i * 80} key={p.slug}>
                <CaseCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseCard({ p }: { p: WorkProject }) {
  return (
    <Link
      to={`/work/${p.slug}`}
      className="card case-card case-card--split"
      aria-label={`View case study: ${p.name}`}
    >
      <div className="case-card__info">
        <span className="chip chip--gold">{p.industry}</span>
        <h3 className="case-card__name">{p.name}</h3>
        <p className="card__body">{p.excerpt}</p>

        {p.metrics && p.metrics.length > 0 && (
          <div className="metric-tiles">
            {p.metrics.map((m) => (
              <div className="metric-tile" key={m.label}>
                <span className="metric-tile__v">{m.value}</span>
                <span className="metric-tile__k">{m.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Illustrative shape, not a plot — the measured figures are the tiles
          beside it. See CaseSpark. */}
      <div className="case-card__panel">
        <p className="case-card__panel-label">
          Growth shape
          <span className="case-card__arrow" aria-hidden="true">
            →
          </span>
        </p>
        <CaseSpark variant={p.spark} />
      </div>
    </Link>
  );
}
