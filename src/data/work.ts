// SCALESY — Selected Work. REAL client engagements.
// EDITED IN THE GOOGLE SHEET (`case_studies` tab). See docs/CONTENT.md.
//
// Do not add a metric Scalesy cannot stand behind — the tiles on each card are
// the figures a prospect will judge you on.
//
// `image` is intentionally empty: the portfolio's only client imagery is
// low-resolution Instagram screenshots, unfit for web. Cards render
// metric-led/typographic until real photography is supplied.
import type { WorkProject } from './types';
import raw from './generated/case-studies.json';

export const work = raw as WorkProject[];
export const featuredWork: WorkProject[] = work.filter((p) => p.featured);

/**
 * Content & production work delivered alongside agency partners. Deliberately
 * separate from `work`: Scalesy's role here was content creation and
 * production on brand shoots — NOT full account ownership. The portfolio
 * states that qualification explicitly; preserve it.
 *
 * Still hand-maintained: a short, stable list that does not appear on the
 * homepage. Move it to the sheet if that stops being true.
 */
export interface CollaborativeBrand {
  name: string;
  detail: string;
  followers: string;
}

export const collaborative: CollaborativeBrand[] = [
  { name: '70MM Male Clothing', detail: 'Premium menswear · 43+ showrooms across Chennai', followers: '28.9K followers' },
  { name: 'SS Bucket Biryani', detail: 'Multi-outlet restaurant brand · Chennai & Dubai', followers: '62.2K followers' },
  { name: 'Statesman Bespoke', detail: 'Custom-built suits & luxury tailoring · Chennai', followers: '2.8K followers' },
];

export const collaborativeNote =
  'Content creation and production, collaborating with agency teams on brand shoots and campaign assets for these established, high-visibility brands.';
