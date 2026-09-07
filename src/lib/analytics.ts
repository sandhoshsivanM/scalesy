// SCALESY — a thin, safe wrapper over GA4's gtag.
//
// Everything here no-ops when gtag is absent, which is the normal case during
// prerender, in dev, and for any visitor running a blocker. Nothing on the site
// may depend on analytics having loaded — call track() freely.
//
// The measurement id lives in VITE_GA_ID (a repo variable in CI, a .env.local
// value for dev). Unset means analytics is simply off; see index.html.

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: string, ...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const GA_ID: string = import.meta.env.VITE_GA_ID ?? '';

export const analyticsEnabled = (): boolean =>
  typeof window !== 'undefined' && typeof window.gtag === 'function';

/**
 * Record a conversion or interaction. Unknown events are fine — GA4 accepts
 * custom names — but prefer the ones already used across the site so reports
 * stay comparable: generate_lead, cta_click, whatsapp_click, email_click,
 * phone_click, portfolio_download.
 */
export function track(event: string, params: GtagParams = {}): void {
  if (!analyticsEnabled()) return;
  // Drop undefined values so GA4 doesn't record the string "undefined".
  const clean: GtagParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') clean[key] = value;
  }
  window.gtag!('event', event, clean);
}

/**
 * Report a client-side route change. The site is prerendered but navigates as
 * an SPA, so without this GA4 only ever sees the first page of a session and
 * every internal journey is invisible.
 */
export function trackPageView(path: string, title?: string): void {
  if (!analyticsEnabled() || !GA_ID) return;
  window.gtag!('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: title ?? document.title,
  });
}
