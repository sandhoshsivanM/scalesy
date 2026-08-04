import { studio, comparison } from '@/data/studio';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';

/**
 * "Every Street Has Two Agencies" — the portfolio's positioning contrast,
 * rendered as two panels: the plain card against the gold-bordered card.
 */
export function WhyScalesy({ index = '03' }: { index?: string }) {
  return (
    <section className="section" id="why" aria-labelledby="why-label">
      <div className="wrap">
        <div className="band__head">
          <Reveal>
            <Eyebrow index={index} id="why-label">
              Why Scalesy Exists
            </Eyebrow>
          </Reveal>
          <Reveal as="h2" className="band__title" delay={80}>
            {comparison.headline}
            <span className="band__title-em">{comparison.headlineEmphasis}</span>
          </Reveal>
          {studio.statement.map((p, i) => (
            <Reveal as="p" className="band__lead" delay={140 + i * 60} key={p.slice(0, 24)}>
              {p}
            </Reveal>
          ))}
        </div>

        <div className="card-grid card-grid--2">
          <Reveal className="card card--pad-lg" delay={200}>
            <p className="eyebrow">{comparison.theirs.title}</p>
            <ul className="marklist marklist--no">
              {comparison.theirs.points.map((p) => (
                <li className="marklist__item" key={p}>
                  <span className="marklist__mark" aria-hidden="true">
                    ✗
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="card card--gold card--pad-lg" delay={280}>
            <p className="eyebrow" style={{ color: 'var(--accent)' }}>
              {comparison.ours.title}
            </p>
            <ul className="marklist marklist--yes">
              {comparison.ours.points.map((p) => (
                <li className="marklist__item" key={p}>
                  <span className="marklist__mark" aria-hidden="true">
                    ✓
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
