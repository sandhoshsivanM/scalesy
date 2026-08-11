import { proof } from '@/data/proof';
import type { ProofFigure } from '@/data/types';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { useCountUp } from '@/hooks/useCountUp';

function Figure({ f }: { f: ProofFigure }) {
  const { ref, display } = useCountUp({
    target: f.count ?? 0,
    pad: f.pad,
    prefix: f.prefix,
    suffix: f.suffix,
  });
  return (
    <li className="stat-bar__item">
      {f.icon && (
        <span className="card__icon card__icon--tint card__icon--badge">
          <Icon name={f.icon} />
        </span>
      )}
      <span className="stat-bar__text">
        {f.count != null ? (
          <span className="stat-bar__value" ref={ref as React.RefObject<HTMLSpanElement>}>
            {display}
          </span>
        ) : (
          <span className="stat-bar__value">{f.value}</span>
        )}
        <span className="stat-bar__label">{f.label}</span>
        <span className="stat-bar__sub">{f.sub}</span>
      </span>
    </li>
  );
}

/**
 * Results snapshot — one bordered bar of divided figures with icon tiles,
 * sitting directly under the client strip as in the layout reference.
 *
 * The reference shows five stats (5+ Years, ₹10Cr+ Ad Spend, 50+ Campaigns,
 * 46K+ Audience, 90% Retention). Only the audience figure is near anything
 * Scalesy has stated, so all six of the portfolio's real "Track Record"
 * figures run here instead — and six divides evenly at every breakpoint.
 */
export function Proof() {
  return (
    <section className="section proof" aria-label="Results snapshot">
      <div className="wrap">
        <Reveal as="ul" className="stat-bar">
          {proof.figures.map((f) => (
            <Figure f={f} key={f.id} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
