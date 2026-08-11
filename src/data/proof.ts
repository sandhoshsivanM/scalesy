// SCALESY — Results snapshot. Every figure here is stated in the Scalesy
// Business Portfolio (public/portfolio/scalesy-business-portfolio.pdf,
// "Track Record"). Nothing is extrapolated, rounded up, or invented.
// `count`/`pad`/`suffix` drive the count-up animation; `value` is the escape
// hatch for figures that aren't a single number.
//
// `id`, `short` and `icon` are presentation metadata added for the homepage
// rebuild — a stable key so the hero can select a subset without index maths,
// a compact label for tight tiles, and the icon shown in the stat bar. None of
// them changes a figure.
import type { ProofFigure } from './types';

export const proof: { figures: ProofFigure[] } = {
  figures: [
    {
      id: 'audience',
      count: 40,
      suffix: 'K+',
      label: 'Personal audience built organically',
      short: 'Audience',
      sub: 'Founder’s own Instagram, from scratch',
      icon: 'founder',
    },
    {
      id: 'brands',
      count: 5,
      suffix: '+',
      label: 'Brands scaled',
      short: 'Brands',
      sub: 'Across fashion, food & education',
      icon: 'team',
    },
    {
      id: 'walkins',
      count: 10,
      suffix: 'X',
      label: 'Best-case walk-in growth',
      short: 'Walk-ins',
      sub: 'From organic content alone',
      icon: 'scale',
    },
    {
      id: 'followers',
      value: '0→20K+',
      label: 'Followers grown for a client',
      short: 'Followers',
      sub: 'From a standing start',
      icon: 'organic',
    },
    {
      id: 'revenue',
      count: 2,
      suffix: 'X',
      label: 'Revenue growth',
      short: 'Revenue',
      sub: 'Driven by a single ad campaign',
      icon: 'paid',
    },
    {
      id: 'collab',
      count: 90,
      suffix: 'K+',
      label: 'Combined audience',
      short: 'Reach',
      sub: 'Across collaborative brand work',
      icon: 'social',
    },
  ],
};

/**
 * The four figures shown in the hero dashboard's KPI row.
 *
 * Selected from the array above rather than duplicated, so the hero and the
 * stat bar can never drift apart. These are LIFETIME portfolio results — the
 * panel's range chip must say so ("To date"), never a rolling window.
 */
const HERO_IDS = ['audience', 'brands', 'walkins', 'revenue'] as const;

export const heroFigures: ProofFigure[] = HERO_IDS.map((id) => {
  const figure = proof.figures.find((f) => f.id === id);
  if (!figure) throw new Error(`proof.ts: no figure with id "${id}"`);
  return figure;
});

/** Display face for a figure — the same string the count-up settles on. */
export function figureValue(f: ProofFigure): string {
  if (f.value) return f.value;
  const n = f.pad ? String(f.count ?? 0).padStart(f.pad, '0') : String(f.count ?? 0);
  return `${f.prefix ?? ''}${n}${f.suffix ?? ''}`;
}
