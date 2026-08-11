// SCALESY — Client testimonials.
//
// DELIBERATELY EMPTY. The Scalesy Business Portfolio contains no testimonials,
// and the layout reference's three quotes belong to a different company —
// publishing invented endorsements attributed to named people is actionable
// under India's misleading-advertising rules and the ASCI code.
//
// The <Testimonials> section renders NOTHING while this array is empty, so the
// homepage simply runs case studies → FAQ/CTA. Add real entries below and the
// section reappears with no code change: a 3-up card grid, plus dot pagination
// once there are more than three.
//
//   export const testimonials: Testimonial[] = [
//     {
//       quote: 'Their automation cut our follow-up time in half.',
//       name: 'Real Person',
//       role: 'Marketing Head',
//       company: 'Real Client Ltd',
//     },
//   ];
//
// Get written permission before publishing anyone's name and words.
import type { Testimonial } from './types';

export const testimonials: Testimonial[] = [];
