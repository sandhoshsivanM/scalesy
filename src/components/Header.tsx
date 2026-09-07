import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './ui/Logo';
import { ThemeToggle } from './ThemeToggle';
import { MobileNav } from './MobileNav';
import { useScrolled } from '@/hooks/useScrolled';
import { useSectionSpy } from '@/hooks/useSectionSpy';
import { primaryNav, spyIds } from '@/data/nav';
import { track } from '@/lib/analytics';

/**
 * Logo left, nav centred, actions right — the layout reference's arrangement.
 *
 * Nav items come from src/data/nav.ts, which documents why "Resources" and the
 * dropdown carets the reference shows are deliberately absent.
 */
export function Header() {
  const scrolled = useScrolled(8);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === '/';
  // Only spy on the homepage — elsewhere the route decides.
  const section = useSectionSpy(isHome ? spyIds : []);

  const isActive = (item: (typeof primaryNav)[number]) => {
    // On an interior route, the route wins: /work highlights Case Studies even
    // though that item also spies on the homepage's #work band.
    if (!isHome) {
      if (item.href === '/work') return pathname.startsWith('/work');
      if (item.href === '/contact') return pathname.startsWith('/contact');
      return false;
    }
    // On the homepage, highlight whichever section is actually being read
    // rather than leaving "Home" lit the whole way down the page.
    return item.spy !== undefined && item.spy === (section ?? 'top');
  };

  return (
    <>
      {/* .on-ink makes this a permanently dark band in both themes, re-scoping
          text, lines and surfaces inside it so the logo, links, toggle and CTA
          all read against black instead of four separate colour treatments. */}
      <header className="site-header on-ink" data-scrolled={scrolled ? '' : undefined}>
        <div className="wrap site-header__inner">
          <Logo variant="header" />

          <nav className="site-nav" aria-label="Primary">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="site-nav__link"
                aria-current={isActive(item) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Grouped so the mobile breakpoint can hide both as a unit. The
              three-track grid centres the nav regardless of this cluster's
              width, so the toggle sitting here does not unbalance it. */}
          <div className="site-header__actions">
            <ThemeToggle />
            <Link
              to="/contact"
              className="btn site-header__cta"
              onClick={() => track('cta_click', { location: 'header' })}
            >
              Book a <span className="site-header__cta-long">Free Strategy </span>Call
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="visually-hidden">Menu</span>
            <span className="menu-toggle__bar" />
            <span className="menu-toggle__bar" />
          </button>
        </div>
      </header>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} nav={primaryNav} />
    </>
  );
}
