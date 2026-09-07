import { Link } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { breadcrumbSchema } from '@/lib/schema';
import { work, collaborative, collaborativeNote } from '@/data/work';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { SplitTextReveal } from '@/components/ui/SplitTextReveal';
import { TickedRule } from '@/components/ui/TickedRule';
import type { WorkProject } from '@/data/types';

export default function Work() {
  return (
    <>
      <Seo
        title="Case Studies — Scalesy"
        description="Real brands, real growth — growth marketing engagements across fashion, food, and education."
        path="/work"
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/work' },
        ])}
      />
      <header className="page-head wrap">
        <Reveal>
          <Eyebrow index="—">Case Studies</Eyebrow>
        </Reveal>
        <SplitTextReveal
          as="h1"
          className="page-head__title"
          lines={['Real Brands.', 'Real Growth.']}
        />
        <Reveal as="p" className="page-head__lead measure" delay={160}>
          A look at the work behind the results — across fashion, food, and education.
        </Reveal>
        <TickedRule className="page-head__rule" />
      </header>

      <section className="section work-index">
        <div className="wrap">
          <div className="work-index__list">
            {work.map((p, i) => (
              <WorkRow key={p.slug} p={p} n={i + 1} />
            ))}
          </div>

          <div className="band__head collab__head">
            <Reveal as="h2" className="band__title">
              Collaborative Work
            </Reveal>
            <Reveal as="p" className="band__lead" delay={80}>
              Content &amp; production work delivered alongside agency partners.
            </Reveal>
          </div>

          <div className="card-grid card-grid--3">
            {collaborative.map((b, i) => (
              <Reveal className="card card--pad-lg" delay={120 + i * 70} key={b.name}>
                <p className="collab__name">{b.name}</p>
                <p className="card__body">{b.detail}</p>
                <p className="collab__followers">{b.followers}</p>
              </Reveal>
            ))}
          </div>

          <Reveal as="p" className="collab__note" delay={300}>
            {collaborativeNote}
          </Reveal>
        </div>
      </section>
    </>
  );
}

/**
 * Metric-led row. The previous version led with `p.image`, but no real project
 * photography exists yet — the numbers carry the row instead.
 */
function WorkRow({ p, n }: { p: WorkProject; n: number }) {
  return (
    <article className="work-row">
      <Reveal className="work-row__inner">
        <span className="work-row__n">{String(n).padStart(2, '0')}</span>

        <div className="work-row__lead">
          <p className="work-item__tag">{p.industry}</p>
          <h2 className="work-item__name">{p.name}</h2>
          <p className="work-item__result">{p.outcome}</p>
          <p className="work-item__excerpt text-secondary">{p.excerpt}</p>

          <dl className="work-item__facts">
            <div>
              <dt>Services</dt>
              <dd>{p.services.join(', ')}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{p.location}</dd>
            </div>
          </dl>

          <Link className="cta work-item__cta" to={`/work/${p.slug}`}>
            <span>View case study</span>
            <span className="cta__arrow" aria-hidden="true">
              →
            </span>
            <span className="cta__bar" />
          </Link>
        </div>

        <div className="card card--pad-lg work-row__metric">
          <p className="case-card__metric">{p.metric}</p>
          <p className="case-card__metric-label">{p.metricLabel}</p>
        </div>
      </Reveal>
    </article>
  );
}
