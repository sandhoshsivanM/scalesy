// SCALESY — the eyebrow / heading / lead above each band of the homepage.
// EDITED IN THE GOOGLE SHEET (`sections` tab). See docs/CONTENT.md.
import sections from './generated/sections.json';

export interface SectionHeading {
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
}

export { sections };
