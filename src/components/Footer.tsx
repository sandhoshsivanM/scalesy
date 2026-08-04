import { Link } from 'react-router-dom';
import { Logo } from './ui/Logo';
import { Tagline } from './ui/Tagline';
import { TickedRule } from './ui/TickedRule';
import { useSmoothScroll } from '@/providers/SmoothScrollProvider';
import { contact } from '@/data/contact';

const nav = [
  { label: 'Case Studies', href: '/work' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#founder' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <TickedRule />

        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo variant="footer" />
            <div className="site-footer__tagline">
              <Tagline align="start" />
            </div>
            <p className="site-footer__studio text-secondary">
              {contact.descriptor}
              <br />
              {contact.location}
            </p>
          </div>

          <nav className="site-footer__col" aria-label="Footer">
            <p className="site-footer__heading">Menu</p>
            {nav.map((item) => (
              <Link key={item.href} to={item.href} className="link-underline">
                {item.label}
              </Link>
            ))}
          </nav>

          {/* The street address that was here ("Teynampet, Chennai 600018")
              was invented — the portfolio states only the city. */}
          <div className="site-footer__col">
            <p className="site-footer__heading">Studio</p>
            <a href={`mailto:${contact.email}`} className="link-underline">
              {contact.email}
            </a>
            <a href={`tel:${contact.phoneHref}`} className="link-underline">
              {contact.phone}
            </a>
            <span className="text-secondary">{contact.location}</span>
          </div>

          {/* Instagram only — no LinkedIn or X account is listed in the
              portfolio, and the previous links pointed at the bare domains. */}
          <div className="site-footer__col">
            <p className="site-footer__heading">Social</p>
            <a href={contact.instagram} className="link-underline" target="_blank" rel="noopener">
              Instagram {contact.instagramHandle}
            </a>
          </div>
        </div>

        <div className="site-footer__base">
          <p className="site-footer__copy">© {year} Scalesy. All rights reserved.</p>
          <button
            className="site-footer__top-link link-underline"
            onClick={() => scrollTo(0, 0)}
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
