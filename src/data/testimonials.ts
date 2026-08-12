// SCALESY — Client testimonials.
// EDITED IN THE GOOGLE SHEET (`testimonials` tab). See docs/CONTENT.md.
//
// The section HIDES ITSELF while this is empty, which is the correct state
// until real quotes exist. Publishing an invented endorsement, or attaching a
// real name to words someone did not say, is actionable under India's
// misleading-advertising rules and the ASCI code — get written permission first.
import type { Testimonial } from './types';
import raw from './generated/testimonials.json';

// The annotation matters while the array is empty: TypeScript infers `never[]`
// from `[]`, which makes every field access downstream an error.
export const testimonials: Testimonial[] = raw;
