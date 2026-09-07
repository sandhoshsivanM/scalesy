// SCALESY — Booking form → Google Forms backend.
//
// The visible form is fully custom (on-brand). On submit it posts the answers
// to a Google Form's response endpoint. Configure `formId` + `entries`, then
// enable email notifications inside the Google Form. See GOOGLE_FORM_SETUP.md.
//
// Until `formId` is filled in, the form runs in DEMO mode: it validates and
// shows the success state but does not send anything.
import type { BookingFormConfig } from './types';
import { services } from './services';

export const bookingForm: BookingFormConfig = {
  formId: 'PASTE_GOOGLE_FORM_ID_HERE',
  entries: {
    name: 'entry.PASTE_NAME_ID',
    email: 'entry.PASTE_EMAIL_ID',
    phone: 'entry.PASTE_PHONE_ID',
    company: 'entry.PASTE_COMPANY_ID',
    service: 'entry.PASTE_SERVICE_ID',
    message: 'entry.PASTE_MESSAGE_ID',
  },
  // Two short-answer questions in the same Google Form, filled by the page
  // rather than the visitor. Leave a value as a PASTE_ placeholder (or drop the
  // key) and that field is simply not sent — the form still submits.
  hiddenEntries: {
    source: 'entry.PASTE_SOURCE_ID',
    page: 'entry.PASTE_PAGE_ID',
  },
  // Derived from the services Scalesy actually sells, so this list can never
  // drift from the site. It previously offered Brand Strategy, Social Media,
  // Website Design and Creative Campaigns — none of which are on the site.
  serviceOptions: [...services.map((s) => s.title), 'Not sure yet'],
};

export const isConfigured = (): boolean =>
  Boolean(bookingForm.formId) && !bookingForm.formId.startsWith('PASTE_');

export const formAction = (): string =>
  isConfigured()
    ? `https://docs.google.com/forms/d/e/${bookingForm.formId}/formResponse`
    : '';

/** An entry id is usable only once its PASTE_ placeholder has been replaced. */
const usable = (id?: string): id is string => Boolean(id) && !id!.startsWith('entry.PASTE_');

/**
 * Where this enquiry came from: UTM parameters when the visit was tagged,
 * otherwise the referring site, otherwise a direct visit. Read at submit time
 * so it reflects the landing URL of the session.
 */
export function attribution(): { source: string; page: string } {
  if (typeof window === 'undefined') return { source: '', page: '' };

  const params = new URLSearchParams(window.location.search);
  const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
    .map((key) => {
      const value = params.get(key);
      return value ? `${key}=${value}` : '';
    })
    .filter(Boolean)
    .join(' | ');

  const referrer = document.referrer;
  const external = referrer && !referrer.startsWith(window.location.origin);

  return {
    source: utm || (external ? `referrer=${referrer}` : 'direct'),
    page: window.location.pathname + window.location.hash,
  };
}

/** Hidden [entryId, value] pairs to append to the payload, skipping unset ids. */
export function hiddenFields(): Array<[string, string]> {
  const { source, page } = attribution();
  const hidden = bookingForm.hiddenEntries ?? {};
  const pairs: Array<[string, string]> = [];
  if (usable(hidden.source)) pairs.push([hidden.source, source]);
  if (usable(hidden.page)) pairs.push([hidden.page, page]);
  return pairs;
}
