// SCALESY — "Why Work With Us Now". Four reasons, verbatim from the Scalesy
// Business Portfolio. Rendered as a 2x2 numbered card grid.

import type { IconName } from '@/components/ui/Icon';

export interface Reason {
  n: string;
  title: string;
  body: string;
  icon: IconName;
}

export const whyNow: Reason[] = [
  {
    n: '1',
    title: 'Founder-Led, Direct Access',
    body: 'You work directly with the person running your account — no rotating account managers.',
    icon: 'founder',
  },
  {
    n: '2',
    title: 'Small, Focused Team',
    body: 'A 5-person team that grows deliberately, client by client — not a bloated, impersonal setup.',
    icon: 'team',
  },
  {
    n: '3',
    title: 'Limited Clients, Full Attention',
    body: 'We take on a small number of brands at a time so every client gets real focus.',
    icon: 'focus',
  },
  {
    n: '4',
    title: 'Early-Stage Advantage',
    body: 'As an early client, you get founder-level attention and pricing that will change as we scale.',
    icon: 'early',
  },
];
