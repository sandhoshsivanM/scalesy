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
}

// "About" targets #why — the "More Than An Agency / We're Your Growth Partner"
// panel. It used to point at #founder, but the Founder band is no longer on the
// homepage (the reference has no slot for it), so that anchor resolved nowhere.
export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#why' },
  { label: 'Services', href: '/#services' },
  { label: 'Case Studies', href: '/work' },
  { label: 'Contact', href: '/contact' },
];

export const footerQuickLinks: NavItem[] = [
  ...primaryNav,
  { label: 'Insights', href: '/insights' },
];
