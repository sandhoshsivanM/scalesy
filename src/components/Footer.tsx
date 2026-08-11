import { Link } from 'react-router-dom';
import { Logo } from './ui/Logo';
import { Tagline } from './ui/Tagline';
import { TickedRule } from './ui/TickedRule';
import { Icon } from './ui/Icon';
import { useSmoothScroll } from '@/providers/SmoothScrollProvider';
import { contact } from '@/data/contact';
import { footerQuickLinks } from '@/data/nav';
import { services } from '@/data/services';
import { asset } from '@/lib/paths';

/**
 * Five-column mega footer, matching the layout reference — with three of its
 * columns changed because the reference's version cannot ship honestly:
 *
 *  - Socials: the reference shows Instagram, LinkedIn, YouTube and WhatsApp.
 *    Only Instagram exists, and Home.tsx already declares `sameAs:
 *    [contact.instagram]` as the complete social graph in the org JSON-LD —
 *    inventing three more would contradict the site's own structured data.
 *    Instagram, email and phone ship instead: same silhouette, three real
 *    destinations.
 *  - Newsletter: there is no mailing list and no backend (bookingForm.ts is
 *    still on a placeholder form ID), so a field that validates, thanks the
 *    user and drops the address would be a dark pattern. Column five keeps
 *    its weight as a "Start here" CTA. When a list exists, a one-question
 *    Google Form plus formAction() from bookingForm.ts is ~15 lines away.
 *  - Privacy Policy / Terms: neither route exists, so both links would 404
 *    from every page. Omitted. NOTE: once the booking form starts collecting
 *    name/email/phone, a privacy notice becomes a real obligation and the ad
 *    platforms will ask for one — reserve /privacy and restore the link then.
 *
 * The band is `.on-ink`, so it renders dark in both themes.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="site-footer on-ink">
      <div className="wrap">
        <TickedRule />

        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo variant="footer" />
            <div className="site-footer__tagline">
              <Tagline align="start" />
            </div>
            <p className="site-footer__desc">
              {contact.descriptor} building strategy-first, full-funnel campaigns with data,
              automation and creativity.
            </p>
            <div className="site-footer__socials">
              <a
                className="site-footer__social"
                href={contact.instagram}
                target="_blank"
                rel="noopener"
                aria-label={`Instagram, ${contact.instagramHandle}`}
              >
                <Icon name="instagram" />
              </a>
              <a
                className="site-footer__social"
                href={`mailto:${contact.email}`}
                aria-label={`Email ${contact.email}`}
              >
                <Icon name="mail" />
              </a>
              <a
                className="site-footer__social"
                href={`tel:${contact.phoneHref}`}
                aria-label={`Call ${contact.phone}`}
              >
                <Icon name="phone" />
              </a>
            </div>
          </div>

          <nav className="site-footer__col" aria-label="Footer">
            <p className="site-footer__heading">Quick Links</p>
            {footerQuickLinks.map((item) => (
              <Link key={item.href} to={item.href} className="link-underline">
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Plain text, not links: no per-service route exists. */}
          <div className="site-footer__col">
            <p className="site-footer__heading">Services</p>
            {services.map((s) => (
              <span className="site-footer__plain" key={s.title}>
                {s.title}
              </span>
            ))}
          </div>

          <div className="site-footer__col">
            <p className="site-footer__heading">Contact Us</p>
            <a href={`tel:${contact.phoneHref}`} className="site-footer__contact-item link-underline">
              <Icon name="phone" />
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="site-footer__contact-item link-underline">
              <Icon name="mail" />
              {contact.email}
            </a>
            <span className="site-footer__contact-item text-secondary">
              <Icon name="pin" />
              {contact.location}
            </span>
          </div>

          <div className="site-footer__col site-footer__start">
            <p className="site-footer__heading">Start Here</p>
            <p className="site-footer__start-copy">{contact.scarcity}</p>
            <Link to="/contact" className="btn">
              Book a Free Strategy Call
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </Link>
            {/* Moved off the hero, which now carries only what the layout
                reference shows. Native anchor, not a route — asset() keeps the
                path correct under the /scalesy base. */}
            <a
              href={asset('/portfolio/scalesy-business-portfolio.pdf')}
              className="link-underline site-footer__plain"
              target="_blank"
              rel="noopener"
            >
              Download the portfolio (PDF)
            </a>
          </div>
        </div>

        <div className="site-footer__base">
          <p className="site-footer__copy">© {year} Scalesy. All rights reserved.</p>
          <button className="site-footer__top-link link-underline" onClick={() => scrollTo(0, 0)}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
