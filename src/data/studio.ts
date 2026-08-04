// SCALESY — Why Scalesy exists. Narrative taken from the Scalesy Business
// Portfolio ("Why Scalesy Exists").
//
// NOTE: no founding year is stated anywhere in the portfolio, so `founded`
// carries only what the document supports — the founder's five years of
// experience. Do not reinstate an "Est." year without confirmation.
import type { Studio } from './types';

export const studio: Studio = {
  statement: [
    'After five years working across in-house teams, agencies, and freelance projects, one gap kept showing up everywhere: posting content isn’t a marketing strategy.',
    'Real growth needs a funnel — clear goals, the right message to the right audience, at the right stage. Scalesy exists to close that gap.',
  ],
  founded: 'Chennai, India',
  signature: 'Princy · Founder, Scalesy',
  image: '', // TODO: supply a real studio/founder photograph.
  founders: [{ name: 'Princy', role: 'Founder' }],
};

/**
 * The portfolio's "Every Street Has Two Agencies" comparison. Rendered as a
 * two-panel contrast — the plain panel against the gold-bordered panel.
 */
export const comparison = {
  headline: 'Every Street Has Two Agencies.',
  headlineEmphasis: 'Almost None of Them Have a Strategy.',
  theirs: {
    title: 'What most agencies do',
    points: [
      'Post content and hope it works',
      'No clear funnel, no defined goals',
      'You’re one of 40+ accounts',
      'Reporting is vague, results unclear',
    ],
  },
  ours: {
    title: 'What Scalesy does',
    points: [
      'Strategy-first, goal-mapped campaigns',
      'Full funnel: Awareness → Leads → Sales',
      'Only a handful of clients at a time',
      'Transparent reporting, real numbers',
    ],
  },
};
