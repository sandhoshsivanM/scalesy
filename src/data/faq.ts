// SCALESY — Frequently asked questions.
//
// DELIBERATELY EMPTY. The layout reference (docs/reference/) shows an FAQ band
// with four questions, but those answers belong to a different company — they
// state turnaround times, budget minimums, and support terms that Scalesy has
// not confirmed. Guessing them would put commitments on the site that nobody
// agreed to.
//
// TODO: supply real Q&A. The reference's four questions are a reasonable
// starting list if you want to answer them:
//   1. How soon can we see results?
//   2. Do you work with startups and small businesses?
//   3. What is the minimum budget to work with Scalesy?
//   4. Do you provide ongoing support and reporting?
//
// The <Faq> section renders nothing while this array is empty.

export interface FaqItem {
  q: string;
  a: string;
}

export const faq: FaqItem[] = [];
