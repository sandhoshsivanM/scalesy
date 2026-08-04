// SCALESY — The founder. Sourced from the Scalesy Business Portfolio
// ("Meet the Person Behind Scalesy").

export interface CareerStage {
  n: string;
  title: string;
  body: string;
}

/** Named FounderProfile to avoid clashing with the minimal `Founder`
 *  ({ name, role }) that `Studio` in ./types.ts already uses. */
export interface FounderProfile {
  name: string;
  role: string;
  headline: string;
  stat: string;
  statLabel: string;
  /** TODO: supply a clean portrait. Page 2 of the portfolio PDF has one, but
   *  it is embedded at presentation resolution — an original file is better. */
  image: string;
  timeline: CareerStage[];
  capabilities: string[];
}

export const founder: FounderProfile = {
  name: 'Princy',
  role: 'Founder, Scalesy',
  headline: 'Meet the Person Behind Scalesy',
  stat: '40K+',
  statLabel: 'Personal Instagram audience built from scratch',
  image: '',
  timeline: [
    {
      n: '1',
      title: 'IT Company',
      body: 'Started her career in a corporate/IT environment — learning how real businesses operate, plan, and make decisions.',
    },
    {
      n: '2',
      title: 'Marketing Agency — 2 Years',
      body: 'Sharpened skills across paid ads, content, and client strategy inside a full-service agency.',
    },
    {
      n: '3',
      title: 'Freelance Growth Marketer — 2 Years',
      body: 'Worked directly with multiple brands across fashion, food, and education — running full campaigns solo, start to finish.',
    },
    {
      n: '4',
      title: 'Founder, Scalesy — Present',
      body: 'Built Scalesy to close a gap she kept seeing across the industry: agencies that post content, but rarely build real strategy.',
    },
  ],
  capabilities: [
    'Meta Ads',
    'SEO',
    'SMM',
    'Content Strategy',
    'Organic Growth',
    'Paid Growth',
  ],
};
