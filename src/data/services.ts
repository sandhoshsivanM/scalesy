// SCALESY — Services. Six entries, rendered as a 3x2 card grid.
//
// Titles and framing follow the layout reference's service grid: Performance
// Marketing, SEO, AI Automation, Content Systems, Landing Pages, and Analytics
// & Reporting. That replaced the earlier set drawn from the portfolio PDF
// (which framed the last three as Social Media / Organic Growth / Paid Growth);
// the disciplines overlap, but the reference's naming is the one being shipped.
//
// One deviation, per the standing rule that figures must be real: the
// reference's AI Automation card claims "Save 20+ hours every week." No such
// measurement exists in the portfolio, so the benefit is stated without the
// invented number. Put it back if it is ever measured.
import type { Service } from './types';

export const services: Service[] = [
  {
    title: 'Performance Marketing',
    icon: 'target',
    summary:
      'Paid campaigns built around the funnel stage they serve — not boosted posts. Launched, measured, and scaled against real revenue.',
  },
  {
    title: 'SEO That Compounds',
    icon: 'search',
    summary:
      'Rank higher and turn organic traffic into sustainable revenue. On-site and local optimisation, including Google My Business.',
  },
  {
    title: 'AI Automation',
    icon: 'automation',
    summary:
      'Automate follow-ups, lead nurturing and CRM workflows, so no enquiry goes cold and your team stops doing it by hand.',
  },
  {
    title: 'Content Systems',
    icon: 'content',
    summary:
      'High-converting content mapped to the funnel: what to say at awareness, what to say at conversion, and why each piece exists.',
  },
  {
    title: 'Landing Pages',
    icon: 'page',
    summary:
      'Conversion-focused landing pages that turn clicks into customers — built around the message and the audience they serve.',
  },
  {
    title: 'Analytics & Reporting',
    icon: 'analytics',
    summary:
      'Data-driven insights with regular reporting, so you always know what is working, what is not, and where the next rupee should go.',
  },
];
