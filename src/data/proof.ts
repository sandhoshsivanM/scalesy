// SCALESY — Results snapshot. Every figure here is stated in the Scalesy
// Business Portfolio (public/portfolio/scalesy-business-portfolio.pdf,
// "Track Record"). Nothing is extrapolated, rounded up, or invented.
// `count`/`pad`/`suffix` drive the count-up animation; `value` is the escape
// hatch for figures that aren't a single number.
import type { ProofFigure } from './types';

export const proof: { figures: ProofFigure[] } = {
  figures: [
    {
      count: 40,
      suffix: 'K+',
      label: 'Personal audience built organically',
      sub: 'Founder’s own Instagram, from scratch',
    },
    {
      count: 5,
      suffix: '+',
      label: 'Brands scaled',
      sub: 'Across fashion, food & education',
    },
    {
      count: 10,
      suffix: 'X',
      label: 'Best-case walk-in growth',
      sub: 'From organic content alone',
    },
    {
      value: '0→20K+',
      label: 'Followers grown for a client',
      sub: 'From a standing start',
    },
    {
      count: 2,
      suffix: 'X',
      label: 'Revenue growth',
      sub: 'Driven by a single ad campaign',
    },
    {
      count: 90,
      suffix: 'K+',
      label: 'Combined audience',
      sub: 'Across collaborative brand work',
    },
  ],
};
