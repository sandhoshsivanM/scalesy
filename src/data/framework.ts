// SCALESY — "How We Build Growth", the portfolio's five stages, verbatim.
// Lifted out of GrowthFramework.tsx so the content lives with every other
// content file rather than inside a component.
import type { IconName } from '@/components/ui/Icon';

export interface FrameworkStep {
  n: string;
  title: string;
  body: string;
  icon: IconName;
}

export const framework: FrameworkStep[] = [
  {
    n: '01',
    title: 'Audit',
    icon: 'audit',
    body: 'We study your brand, market, and current marketing — what’s working and what isn’t.',
  },
  {
    n: '02',
    title: 'Strategy',
    icon: 'strategy',
    body: 'We map a funnel: awareness, engagement, conversion, retention — with clear goals at each stage.',
  },
  {
    n: '03',
    title: 'Content & Ads',
    icon: 'creative',
    body: 'We build creative and campaigns designed for the specific stage of the funnel they serve.',
  },
  {
    n: '04',
    title: 'Launch',
    icon: 'launch',
    body: 'Campaigns go live across the right channels — organic and paid, working together.',
  },
  {
    n: '05',
    title: 'Optimize & Scale',
    icon: 'scale',
    body: 'We track real numbers, refine what’s working, and scale spend and content behind it.',
  },
];
