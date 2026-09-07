// SCALESY — navigation, shared by Header, MobileNav and Footer so the three
// can never drift apart.
//
// Every destination below exists. The layout reference also shows a
// "Resources ▾" item, which is deliberately absent: src/data/insights.ts is
// empty by design, and a top-level nav item pointing at an empty state is
// worse than no item. Insights stays a footer link, where the honest empty
// state is a reasonable landing.
//
// No dropdown carets either. With no submenu to open, a caret is a promise
// the UI doesn't keep — and aria-haspopup on a plain link would be a lie.

export interface NavItem {
  label: string;
  href: string;
  /**
   * Homepage section id this item represents, for the header's scroll spy.
   * Note "Case Studies" navigates to the /work route but still spies on the
   * homepage's #work band, so scrolling into it highlights the right item.
   * `'top'` means "above every section".
   */
  spy?: string;
}

// "About" is a real page now. It previously pointed at the homepage's #why
// panel, which was itself a fallback after the Founder band left the homepage —
// /about is where the founder, the studio statement and the "why now" reasons
// actually live. It keeps spying on #why so scrolling that band still
// highlights the item.
export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/', spy: 'top' },
  { label: 'About', href: '/about', spy: 'why' },
  // Points at the /services route now that each service has a page of its own.
  // It keeps spying on the homepage's #services band so scrolling into that
  // band still highlights this item.
  { label: 'Services', href: '/services', spy: 'services' },
  { label: 'Case Studies', href: '/work', spy: 'work' },
  { label: 'Contact', href: '/contact' },
];

/** Section ids the header spies on, in document order. */
export const spyIds: string[] = primaryNav
  .map((i) => i.spy)
  .filter((s): s is string => Boolean(s) && s !== 'top');

export const footerQuickLinks: NavItem[] = [
  ...primaryNav,
  { label: 'Insights', href: '/insights' },
];
