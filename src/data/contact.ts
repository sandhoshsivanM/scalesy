// SCALESY — Contact details. SINGLE SOURCE OF TRUTH.
//
// Every one of these is stated on the closing page of the Scalesy Business
// Portfolio. Previously these values were hardcoded and fabricated across six
// files (hello@scalesy.com, +91 44 4000 1200) — import from here instead so a
// change lands everywhere at once.
//
// NOTE: the portfolio gives a Gmail address. The layout reference shows
// hello@scalesy.in, but that belongs to a different deck. If a domain mailbox
// is live, change `email` here and it updates site-wide.

export const contact = {
  email: 'scalesy.work@gmail.com',
  /** Display form. */
  phone: '+91 73582 97401',
  /** tel: href form — digits only, no spaces. */
  phoneHref: '+917358297401',
  instagram: 'https://www.instagram.com/scalesy.in/',
  instagramHandle: '@scalesy.in',
  location: 'Chennai, India',
  /** Closing line from the portfolio. */
  scarcity: 'Only a few client spots open each month — let’s see if it’s a fit.',
  tagline: 'Growth Marketing, Built to Scale.',
  descriptor: 'AI-Powered Growth Marketing Firm',
} as const;
