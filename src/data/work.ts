// SCALESY — Selected Work. REAL client engagements, sourced verbatim from the
// Scalesy Business Portfolio (public/portfolio/scalesy-business-portfolio.pdf).
// Every figure below appears in that document. Do not add a metric that isn't
// in the portfolio — docs/reference/ is a LAYOUT reference only, its numbers
// belong to a different deck and are not Scalesy's.
//
// `image` is intentionally empty: the portfolio's only client imagery is
// low-resolution Instagram screenshots, unfit for web. Cards render
// metric-led/typographic until real photography is supplied.
//
// `metrics` are the card's tiles. Each one is re-expressed from that project's
// OWN `sections` prose below — no new figure is introduced, and the counts
// legitimately vary from one to three (the portfolio simply reports more about
// some engagements than others). `spark` names an illustrative chart SHAPE for
// the card, never a data series — see CaseSpark.
import type { WorkProject } from './types';

export const work: WorkProject[] = [
  {
    slug: 'young-men-tailors',
    outcome: 'A modest local following turned into a genuine walk-in and revenue driver.',
    metric: '+10,000',
    metricLabel: 'Instagram followers in 1 month',
    name: 'Young Men Tailors',
    industry: 'Fashion & Apparel',
    location: 'Chennai',
    year: '2025',
    services: ['Organic Growth', 'Performance Marketing', 'SEO'],
    image: '',
    featured: true,
    metrics: [
      { value: '+10,000', label: 'Instagram followers, 1 month' },
      { value: '10X', label: 'Walk-in customers' },
      { value: '2X', label: 'Revenue growth' },
    ],
    spark: 'rise',
    excerpt:
      'Premium tailoring & customised clothing in Chennai. Organic content and paid ads working together — 10X walk-ins and 2X revenue.',
    intro:
      'Organic content strategy, Meta Ads campaign management, and Google My Business optimisation — run together rather than in isolation.',
    sections: [
      {
        heading: 'What we did',
        body: 'Organic content strategy built around reels and brand storytelling. Meta Ads campaign management. Google My Business optimisation to capture local intent.',
      },
      {
        heading: 'The numbers',
        body: '+10,000 Instagram followers gained in one month through organic content. 10X increase in walk-in customers from organic growth alone. 2X revenue growth driven by Meta Ads campaigns.',
      },
      {
        heading: 'The result',
        body: 'Organic content and paid ads worked together to turn a modest local following into a genuine walk-in and revenue driver — not just vanity metrics.',
      },
    ],
  },
  {
    slug: 'the-dressing-trunk',
    outcome: 'Conversions so strong the client asked us to pause the ads.',
    metric: 'Paused',
    metricLabel: 'Demand outpaced fulfilment',
    name: 'The Dressing Trunk',
    industry: 'Designer Fashion',
    location: '7,394+ followers',
    year: '2025',
    services: ['Influencer Marketing', 'Performance Marketing', 'SEO'],
    image: '',
    featured: true,
    metrics: [
      { value: 'Paused', label: 'Demand outpaced fulfilment' },
      { value: '1', label: 'Influencer campaign repurposed' },
    ],
    spark: 'step',
    excerpt:
      'An exclusive designer clothing brand. The influencer-led ad strategy converted so well the client couldn’t keep up with incoming orders.',
    intro:
      'Influencer campaign management, with the resulting content repurposed into paid ad creative — then targeted on campaign performance.',
    sections: [
      {
        heading: 'What we did',
        body: 'Influencer marketing campaign management. Repurposed influencer content into Meta ad creative. Meta Ads targeting based on campaign performance. SEO optimisation for their website.',
      },
      {
        heading: 'The numbers',
        body: 'One influencer campaign repurposed into paid ad creative. Client asked us to pause ads — demand outpaced fulfilment.',
      },
      {
        heading: 'The result',
        body: 'Sales conversions were so strong from the influencer-led ad strategy that the client asked us to pause campaigns — they couldn’t keep up with incoming orders.',
      },
    ],
  },
  {
    slug: 'soil-sweets-and-snacks',
    outcome: 'Growth that funded expansion into a new venture in Chennai.',
    metric: 'New City',
    metricLabel: 'Expansion on the back of growth',
    name: 'Soil Sweets & Snacks',
    industry: 'Food & Beverage',
    location: 'Pan-India Delivery',
    year: '2025',
    services: ['Content Strategy', 'Performance Marketing', 'SEO'],
    image: '',
    featured: true,
    metrics: [{ value: 'New City', label: 'Expansion funded by growth' }],
    spark: 'plateau',
    excerpt:
      'Traditional sweets & millet savouries. Consistent content plus performance marketing gave the brand the base to expand confidently.',
    intro:
      'Stall and event content capture, product montage creation, Meta Ads, and local SEO — a full-funnel presence for a pan-India delivery brand.',
    sections: [
      {
        heading: 'What we did',
        body: 'Stall & event content capture. Product montage content creation. Meta Ads campaign management. Local SEO optimisation.',
      },
      {
        heading: 'The numbers',
        body: 'Strong, consistent sales growth from paid ads combined with local SEO. Expansion into a new venture in Chennai on the back of that growth.',
      },
      {
        heading: 'The result',
        body: 'Consistent content and performance marketing gave the brand the visibility and sales base to confidently expand into a new venture in Chennai.',
      },
    ],
  },
  {
    slug: 'malini-udhayakumar',
    outcome: 'A brand-new profile turned into a consistent lead source for course sales.',
    metric: '0 → 20K+',
    metricLabel: 'Followers built from scratch',
    name: 'Malini Udhayakumar',
    industry: 'Personal Brand & Education',
    location: 'Toronto, Canada',
    year: '2025',
    services: ['Organic Growth', 'Content Strategy', 'Performance Marketing'],
    image: '',
    featured: true,
    metrics: [
      { value: '0 → 20K+', label: 'Followers from scratch' },
      { value: '2', label: 'Platforms built' },
    ],
    spark: 'rise',
    excerpt:
      'Artist, coach & online art educator. Built a social presence from zero across two platforms into a consistent enrolment channel.',
    intro:
      'A full-funnel approach — audience building from a standing start, plus targeted ads for course and app signups.',
    sections: [
      {
        heading: 'What we did',
        body: 'Built social presence from zero across 2 platforms. Organic content strategy. Meta Ads campaigns. Lead generation for online and in-person art courses.',
      },
      {
        heading: 'The numbers',
        body: '0 → 20K+ followers built from scratch across two platforms. Consistent qualified leads for course enrolments and app signups.',
      },
      {
        heading: 'The result',
        body: 'A full-funnel approach — audience building plus targeted ads — turned a brand-new profile into a consistent lead source for course sales.',
      },
    ],
  },
];

export const featuredWork: WorkProject[] = work.filter((p) => p.featured);

/**
 * Content & production work delivered alongside agency partners. Deliberately
 * kept separate from `work` above: Scalesy's role here was content creation and
 * production on brand shoots and campaign assets — NOT full account ownership.
 * The portfolio states that qualification explicitly; preserve it.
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
