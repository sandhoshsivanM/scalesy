// SCALESY — Frequently asked questions.
//
// The four questions are the layout reference's. The ANSWERS are written only
// from what the Scalesy Business Portfolio actually states — the five-stage
// process, the deliberate client cap, founder-led delivery, and transparent
// reporting. Where the reference's answer quoted a commitment the portfolio
// does not make (specific turnaround windows, a rupee budget minimum), the
// answer here describes the real position instead of inventing a number.
//
// ⚠️ REVIEW BEFORE LAUNCH. These are commitments to prospective clients.
// Princy should confirm every one, and add a real budget floor to Q3 if there
// is one.

export interface FaqItem {
  q: string;
  a: string;
}

export const faq: FaqItem[] = [
  {
    q: 'How soon can we see results?',
    a: 'It depends on the channel. Paid campaigns produce measurable data within the first few weeks, because we launch, measure and adjust against real numbers from day one. Organic growth and SEO compound more slowly — the portfolio work that added 10,000 followers in a month, and the profile taken from zero to 20K+, both came from sustained content rather than a single push. You get reporting throughout, so you see the direction early even where the outcome takes longer.',
  },
  {
    q: 'Do you work with startups and small businesses?',
    a: 'Yes — most of the work in our portfolio is exactly that. Young Men Tailors, Soil Sweets & Snacks and Malini Udhayakumar were all small or single-founder brands when we started. What matters is whether there is a real product and a real audience to reach, not the size of the company.',
  },
  {
    q: 'What is the minimum budget to work with Scalesy?',
    a: 'We do not publish a fixed minimum, because the right spend depends on your market, your margins and whether you need paid, organic or both. On the first call we map what your goals actually require and tell you plainly whether the budget you have in mind can reach them — including when the honest answer is that it cannot yet.',
  },
  {
    q: 'Do you provide ongoing support and reporting?',
    a: 'Yes. Transparent reporting with real numbers is one of the things Scalesy was built to fix, and it is part of every engagement. You work directly with the person running your account — there are no rotating account managers — and we deliberately take on a small number of brands at a time so each one gets that attention.',
  },
];
