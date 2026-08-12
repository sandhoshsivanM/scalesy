// SCALESY — Frequently asked questions.
// EDITED IN THE GOOGLE SHEET (`faq` tab). See docs/CONTENT.md.
//
// These are commitments to prospective clients — read them back before
// publishing. The <Faq> panel renders nothing while the tab is empty, and the
// closing CTA goes full width instead.
import faq from './generated/faq.json';

export interface FaqItem { q: string; a: string }

export { faq };
