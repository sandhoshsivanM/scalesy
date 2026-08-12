// SCALESY — "A Proven 5-Step Growth System".
// EDITED IN THE GOOGLE SHEET (`framework` tab). See docs/CONTENT.md.
// Step numbers come from row order, so inserting a step renumbers the rest.
import type { IconName } from '@/components/ui/Icon';
import raw from './generated/framework.json';

export interface FrameworkStep {
  n: string;
  title: string;
  body: string;
  icon: IconName;
}

// Cast is backed by the sync's icon validation — see services.ts.
export const framework = raw as FrameworkStep[];
