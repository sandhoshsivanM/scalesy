// SCALESY — Selected Work. REAL client engagements.
//
// EDITED IN THE GOOGLE SHEET, not here. See docs/CONTENT.md.
// `src/data/generated/case-studies.json` is written by scripts/sync-content.mjs
// and committed, so the build never touches the network.
//
// Do not add a metric that Scalesy cannot stand behind — the sheet's own
// header row says so, and the `metrics` tiles on each card are the figures a
// prospect will judge you on.
//
// `image` is intentionally empty: the portfolio's only client imagery is
// low-resolution Instagram screenshots, unfit for web. Cards render
// metric-led/typographic until real photography is supplied.
import type { WorkProject } from './types';
import projects from './generated/case-studies.json';

export const work: WorkProject[] = projects as WorkProject[];

export const featuredWork: WorkProject[] = work.filter((p) => p.featured);

/**
 * Content & production work delivered alongside agency partners. Deliberately
 * kept separate from `work` above: Scalesy's role here was content creation and
 * production on brand shoots and campaign assets — NOT full account ownership.
 * The portfolio states that qualification explicitly; preserve it.
 *
 * Still hand-maintained: this is a short, stable list that has not needed to
 * change, and it does not appear on the homepage. Move it to the sheet if that
 * stops being true.
 */
export interface CollaborativeBrand {
  name: string;
  detail: string;
  followers: string;
}

export const collaborative: CollaborativeBrand[] = [
  {
    name: '70MM Male Clothing',
    detail: 'Premium menswear · 43+ showrooms across Chennai',
    followers: '28.9K followers',
  },
  {
    name: 'SS Bucket Biryani',
    detail: 'Multi-outlet restaurant brand · Chennai & Dubai',
    followers: '62.2K followers',
  },
  {
    name: 'Statesman Bespoke',
    detail: 'Custom-built suits & luxury tailoring · Chennai',
    followers: '2.8K followers',
  },
];

export const collaborativeNote =
  'Content creation and production, collaborating with agency teams on brand shoots and campaign assets for these established, high-visibility brands.';
