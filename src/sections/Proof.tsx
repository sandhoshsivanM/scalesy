import { proof } from '@/data/proof';
import type { ProofFigure } from '@/data/types';
import { Reveal } from '@/components/ui/Reveal';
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
      {f.count != null ? (
        <span className="stat-bar__value" ref={ref as React.RefObject<HTMLSpanElement>}>
          {display}
        </span>
      ) : (
        <span className="stat-bar__value">{f.value}</span>
      )}
      <span className="stat-bar__label">{f.label}</span>
      <span className="stat-bar__sub">{f.sub}</span>
    </li>
  );
}

/**
 * Results snapshot — a single bordered row of divided figures, sitting
 * directly under the client strip as in the layout reference.
 *
 * Every figure comes from the portfolio's "Track Record" page; see
 * src/data/proof.ts.
 */
export function Proof() {
  return (
    <section className="section proof" aria-label="Results snapshot">
      <div className="wrap">
        <Reveal as="ul" className="stat-bar">
          {proof.figures.map((f) => (
            <Figure f={f} key={f.label} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
