import { founder } from '@/data/founder';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';

/**
 * "Meet the Person Behind Scalesy" — founder card on the left, career timeline
 * on the right, capability chips beneath. Mirrors the portfolio's layout.
 *
 * `founder.image` is empty until a real portrait is supplied; the card falls
 * back to the monogram rather than rendering a broken <img>.
 */
export function Founder({ index = '06' }: { index?: string }) {
  return (
    <section className="section founder" id="founder" aria-labelledby="founder-label">
      <div className="wrap">
        <div className="band__head">
          <Reveal>
            <Eyebrow index={index} id="founder-label">
              The Founder
            </Eyebrow>
          </Reveal>
          <Reveal as="h2" className="band__title" delay={80}>
            {founder.headline}
          </Reveal>
        </div>

        <div className="founder__inner">
          <Reveal className="card card--pad-lg founder__card" delay={140}>
            <div className="founder__portrait">
              {founder.image ? (
                <img src={founder.image} alt={`${founder.name}, ${founder.role}`} loading="lazy" />
              ) : (
                <span className="founder__monogram" aria-hidden="true">
                  {founder.name.charAt(0)}
                </span>
              )}
            </div>
            <p className="founder__name">{founder.name}</p>
            <p className="founder__role text-secondary">{founder.role}</p>
            <div className="card__rule" />
            <p className="founder__stat">{founder.stat}</p>
            <p className="founder__stat-label text-secondary">{founder.statLabel}</p>
          </Reveal>

          <div className="founder__timeline">
            <ol className="timeline">
              {founder.timeline.map((stage, i) => (
                <Reveal as="li" className="timeline__item" delay={180 + i * 70} key={stage.n}>
                  <span className="card__badge" aria-hidden="true">
                    {stage.n}
                  </span>
                  <div className="timeline__body">
                    <h3 className="timeline__title">{stage.title}</h3>
                    <p className="timeline__text text-secondary">{stage.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal className="chip-row founder__caps" delay={460}>
              {founder.capabilities.map((c) => (
                <span className="chip" key={c}>
                  {c}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
