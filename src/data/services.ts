// SCALESY — Services. Six entries, rendered as a 3x2 card grid.
// Drawn from the capability set stated in the Scalesy Business Portfolio
// (founder capability tags + the work actually delivered in the case studies):
// Meta Ads · SEO · SMM · Content Strategy · Organic Growth · Paid Growth.
import type { Service } from './types';

export const services: Service[] = [
  {
    title: 'Performance Marketing',
    icon: 'target',
    summary:
      'Meta Ads built around the funnel stage they serve — not boosted posts. Campaigns are launched, measured, and scaled against real revenue.',
  },
  {
    title: 'SEO',
    icon: 'search',
    summary:
      'Local and on-site optimisation, including Google My Business, so the demand you create can actually find you.',
  },
  {
    title: 'Social Media Marketing',
    icon: 'social',
    summary:
      'A consistent, managed presence across platforms — reels, brand storytelling, and the posting discipline that compounds.',
  },
  {
    title: 'Content Strategy',
    icon: 'content',
    summary:
      'Content mapped to the funnel: what to say at awareness, what to say at conversion, and why each piece exists.',
  },
  {
    title: 'Organic Growth',
    icon: 'organic',
    summary:
      'Audience built from a standing start. Content designed to earn reach rather than rent it — the base every paid campaign performs better on.',
  },
  {
    title: 'Paid Growth',
    icon: 'paid',
    summary:
      'Budget deployed behind what is already working. Continuous testing, then scale — spend follows evidence, not instinct.',
  },
];
