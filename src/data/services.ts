// SCALESY — Services. EDITED IN THE GOOGLE SHEET (`services` tab).
// See docs/CONTENT.md. src/data/generated/services.json is written by
// scripts/sync-content.mjs and committed, so the build never touches the network.
import type { Service } from './types';
import raw from './generated/services.json';
import { work } from './work';

// JSON widens every string, so `icon` arrives as `string`. The cast is safe
// because the sync rejects any icon that isn't in the shipped set before the
// file is ever written — see checkIcon() in scripts/sync-content.mjs.
export const services = raw as Service[];

export const serviceBySlug = (slug?: string): Service | undefined =>
  services.find((s) => s.slug === slug);

/**
 * Case studies that list this service. The `services` column on a case study is
 * free text authored in the sheet, so it is matched loosely rather than by
 * slug — "SEO" on a case study should find "SEO That Compounds" here. This
 * cross-linking is where most of the SEO value of the service pages comes from.
 */
export function relatedWorkFor(service: Service) {
  const needle = service.title.toLowerCase();
  return work.filter((project) =>
    project.services.some((tag) => {
      const t = tag.toLowerCase();
      return needle.includes(t) || t.includes(needle.split(' ')[0]);
    }),
  );
}

export type { Service };
