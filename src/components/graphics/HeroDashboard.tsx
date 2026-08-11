import { useId } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { Icon } from '@/components/ui/Icon';
import { heroFigures, figureValue } from '@/data/proof';
import { services } from '@/data/services';

/**
 * SCALESY — hero dashboard.
 *
 * The layout reference puts an analytics panel in the hero. This is that panel,
 * built in the brand's own vocabulary, with three deliberate departures from
 * the reference — each one because the reference's version would state
 * something untrue:
 *
 *  1. The KPI values are Scalesy's REAL portfolio figures (proof.ts), not the
 *     reference's 2,543 leads / ₹78 CPL / ₹32.6L / 4.6X. They are imported
 *     rather than hardcoded so they cannot drift.
 *  2. Those figures are LIFETIME results, so the range chip reads "To date".
 *     The reference's "Last 30 Days" over lifetime numbers would be a lie by
 *     juxtaposition. For the same reason there are no ↑/↓ deltas: there is no
 *     comparison period for a lifetime figure.
 *  3. The chart is an illustrative diagram, captioned as one, with numeric
 *     ticks rather than dates — no underlying time series exists to plot, and
 *     dated axes would present invented data as measurement. The real numbers
 *     are the KPI tiles directly above it.
 *
 * Values render as static text, never useCountUp: that hook initialises to
 * format(0), so a prerendered hero would read "0K+" before hydration.
 */

const W = 640;
const H = 250;
const PAD = { l: 8, r: 16, t: 22, b: 40 };

// Normalised 0..1. An illustrative compounding shape — see the caption.
const ORGANIC = [0.16, 0.24, 0.3, 0.43, 0.51, 0.64, 0.77, 0.92];
const PAID = [0.07, 0.11, 0.18, 0.23, 0.34, 0.4, 0.54, 0.62];

const px = (i: number, n: number) => PAD.l + (i / (n - 1)) * (W - PAD.l - PAD.r);
const py = (v: number) => H - PAD.b - v * (H - PAD.t - PAD.b);

// toFixed is not cosmetic: it guarantees the SSG render and the hydrated
// render produce byte-identical point strings.
const points = (s: number[]) =>
  s.map((v, i) => `${px(i, s.length).toFixed(1)},${py(v).toFixed(1)}`).join(' ');

const areaPath = (s: number[]) =>
  `M${px(0, s.length).toFixed(1)},${(H - PAD.b).toFixed(1)} ` +
  s.map((v, i) => `L${px(i, s.length).toFixed(1)},${py(v).toFixed(1)}`).join(' ') +
  ` L${px(s.length - 1, s.length).toFixed(1)},${(H - PAD.b).toFixed(1)} Z`;

const organicPoints = points(ORGANIC);
const paidPoints = points(PAID);
const organicArea = areaPath(ORGANIC);

const gridYs = [0.25, 0.5, 0.75].map((f) => (PAD.t + f * (H - PAD.t - PAD.b)).toFixed(1));

interface HeroDashboardProps {
  className?: string;
}

export function HeroDashboard({ className = '' }: HeroDashboardProps) {
  const ref = useReveal<HTMLDivElement>();
  // useId returns ":r0:" — the colons are invalid inside url(#…).
  const clipId = `hd-wipe-${useId().replace(/:/g, '')}`;

  return (
    <div className={`hd ${className}`.trim()} ref={ref}>
      <div className="hd__head">
        <p className="hd__title">Track Record</p>
        <span className="hd__chip">To date</span>
      </div>

      <ul className="hd__kpis">
        {heroFigures.map((f) => (
          <li className="hd__kpi" key={f.id}>
            <span className="hd__kpi-label">{f.short ?? f.label}</span>
            <span className="hd__kpi-value">{figureValue(f)}</span>
            <span className="hd__kpi-sub">{f.sub}</span>
          </li>
        ))}
      </ul>

      <div className="hd__chart">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="hd__svg"
          role="img"
          aria-label="Diagram: organic and paid growth compounding together over eight stages. Illustrative shape — the figures are the four values above."
        >
          <defs>
            {/* One clip wipes both series together. stroke-dashoffset is not
                available here: the Paid series already spends stroke-dasharray
                on its dash pattern, which is its identity channel. */}
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
              <rect className="hd__wipe" x="0" y="0" width={W} height={H} />
            </clipPath>
            {/* Area fill fades to nothing at the baseline. A flat low-alpha
                block reads as a grey slab; the fade is what makes it a chart. */}
            <linearGradient id="hd-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--gold-400)" stopOpacity="0.30" />
              <stop offset="55%" stopColor="var(--gold-500)" stopOpacity="0.10" />
              <stop offset="100%" stopColor="var(--gold-500)" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g className="hd__grid">
            {gridYs.map((y) => (
              <line key={y} x1={PAD.l} y1={y} x2={W - PAD.r} y2={y} />
            ))}
          </g>
          <line className="hd__axis" x1={PAD.l} y1={H - PAD.b} x2={W - PAD.r} y2={H - PAD.b} />

          <g>
            {ORGANIC.map((_, i) => {
              const x = px(i, ORGANIC.length);
              return (
                <g key={i}>
                  <line className="hd__tick" x1={x} y1={H - PAD.b} x2={x} y2={H - PAD.b + 6} />
                  <text className="hd__tick-num" x={x} y={H - PAD.b + 22}>
                    {`0${i + 1}`}
                  </text>
                </g>
              );
            })}
          </g>

          <g clipPath={`url(#${clipId})`}>
            <path className="hd__area" d={organicArea} />
            <polyline className="hd__line hd__line--paid" points={paidPoints} />
            <polyline className="hd__line hd__line--organic" points={organicPoints} />
            {/* Endpoint nodes only — a node on every point turns to noise. */}
            <rect
              className="hd__node hd__node--paid"
              x={px(PAID.length - 1, PAID.length) - 3.5}
              y={py(PAID[PAID.length - 1]) - 3.5}
              width="7"
              height="7"
            />
            <rect
              className="hd__node"
              x={px(ORGANIC.length - 1, ORGANIC.length) - 3.5}
              y={py(ORGANIC[ORGANIC.length - 1]) - 3.5}
              width="7"
              height="7"
            />
          </g>
        </svg>

        {/* The reference floats a data readout here. With two series a legend
            is required anyway, so this panel does necessary work instead of
            quoting numbers that were never measured. */}
        <div className="hd__key">
          <span className="hd__key-head">Full funnel</span>
          <span className="hd__key-row">
            <span className="hd__key-swatch" aria-hidden="true" />
            Organic
          </span>
          <span className="hd__key-row">
            <span className="hd__key-swatch hd__key-swatch--paid" aria-hidden="true" />
            Paid
          </span>
        </div>
      </div>

      <div className="hd__caption">
        <span>Fig. 01</span>
        <span>Compounding, illustrated</span>
      </div>

      {/* The reference labels this row with Meta / Google / YouTube / LinkedIn
          logos. Two of those channels aren't in services.ts — Scalesy doesn't
          claim them — and shipping four trademarks needs a licence we don't
          have. The six real services carry the row instead. */}
      <div className="hd__channels">
        <p className="hd__channels-label">What we run</p>
        <ul className="hd__channel-list">
          {services.map((s) => (
            <li className="hd__channel" key={s.title}>
              <Icon name={s.icon} />
              <span className="hd__channel-name">{s.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
