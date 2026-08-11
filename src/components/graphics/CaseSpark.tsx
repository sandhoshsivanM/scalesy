import { useReveal } from '@/hooks/useReveal';

/**
 * Small chart for a case-study card.
 *
 * IMPORTANT: this is a diagram, not a plot. The portfolio reports outcomes
 * ("+10,000 followers in one month") but no underlying time series, so there is
 * nothing to chart. The shapes below are abstract and carry NO axis numbers —
 * numeric axes here would present invented data as measurement. The real
 * figures sit in the metric tiles directly above, and the aria-label says so.
 */

const W = 320;
const H = 96;
const PAD = { l: 4, r: 6, t: 10, b: 8 };

// Normalised 0..1 shapes, keyed to the character of each engagement.
const SHAPES = {
  rise: [0.08, 0.16, 0.26, 0.4, 0.55, 0.72, 0.9],
  step: [0.1, 0.14, 0.42, 0.5, 0.52, 0.86, 0.88],
  plateau: [0.12, 0.3, 0.5, 0.62, 0.68, 0.72, 0.76],
} as const;

export type SparkVariant = keyof typeof SHAPES;

const px = (i: number, n: number) => PAD.l + (i / (n - 1)) * (W - PAD.l - PAD.r);
const py = (v: number) => H - PAD.b - v * (H - PAD.t - PAD.b);

interface CaseSparkProps {
  variant?: SparkVariant;
  className?: string;
  /** Override when the chart isn't sitting next to metric tiles. */
  ariaLabel?: string;
}

export function CaseSpark({
  variant = 'rise',
  className = '',
  ariaLabel = 'Illustrative growth shape. The measured figures are listed alongside.',
}: CaseSparkProps) {
  const ref = useReveal<HTMLDivElement>();
  const s = SHAPES[variant];

  // toFixed keeps the SSG and hydrated renders byte-identical.
  const line = s.map((v, i) => `${px(i, s.length).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  const area =
    `M${px(0, s.length).toFixed(1)},${(H - PAD.b).toFixed(1)} ` +
    s.map((v, i) => `L${px(i, s.length).toFixed(1)},${py(v).toFixed(1)}`).join(' ') +
    ` L${px(s.length - 1, s.length).toFixed(1)},${(H - PAD.b).toFixed(1)} Z`;

  return (
    <div className={`spark ${className}`.trim()} ref={ref}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="spark__svg"
        role="img"
        aria-label={ariaLabel}
      >
        <g className="spark__grid">
          {[0.33, 0.66].map((f) => {
            const y = (PAD.t + f * (H - PAD.t - PAD.b)).toFixed(1);
            return <line key={f} x1={PAD.l} y1={y} x2={W - PAD.r} y2={y} />;
          })}
        </g>
        <line className="spark__axis" x1={PAD.l} y1={H - PAD.b} x2={W - PAD.r} y2={H - PAD.b} />
        <path className="spark__area" d={area} />
        <polyline className="spark__line" points={line} pathLength={1} />
        <rect
          className="spark__node"
          x={px(s.length - 1, s.length) - 3}
          y={py(s[s.length - 1]) - 3}
          width="6"
          height="6"
        />
      </svg>
    </div>
  );
}
