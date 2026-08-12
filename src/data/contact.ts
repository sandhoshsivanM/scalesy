// SCALESY — Contact details. SINGLE SOURCE OF TRUTH.
// EDITED IN THE GOOGLE SHEET (`contact` tab). See docs/CONTENT.md.
//
// `phoneHref` is derived from `phone` by the sync (digits only), so there is
// only ever one number to keep correct.
import contact from './generated/contact.json';

export { contact };
