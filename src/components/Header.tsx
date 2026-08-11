import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './ui/Logo';
import { ThemeToggle } from './ThemeToggle';
import { MobileNav } from './MobileNav';
import { useScrolled } from '@/hooks/useScrolled';
import { primaryNav } from '@/data/nav';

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

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/work') return pathname.startsWith('/work');
    if (href === '/contact') return pathname.startsWith('/contact');
    return false;
  };

  return (
    <>
      <header className="site-header" data-scrolled={scrolled ? '' : undefined}>
        <div className="wrap site-header__inner">
          <Logo variant="header" />

          <nav className="site-nav" aria-label="Primary">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="site-nav__link"
                aria-current={isActive(item.href) ? 'page' : undefined}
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
            <Link to="/contact" className="btn site-header__cta">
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
