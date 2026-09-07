import { Link } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { TickedRule } from '@/components/ui/TickedRule';
import { contact } from '@/data/contact';
import { track } from '@/lib/analytics';

/**
 * Conversion destination. The booking form posts no-cors, so its response is
 * opaque and the in-place success state is the only signal the visitor gets —
 * fine for them, useless to Google Ads and Meta, which count a *pageview* on a
 * URL only they and we can see. This page is that URL.
 *
 * Deliberately noindex: it must never appear in search results, or the
 * conversion count becomes meaningless.
 */
export default function ThankYou() {
  return (
    <>
      <Seo
        title="Thank you — Scalesy"
        description="Your request is in. We'll be in touch to arrange your strategy call."
        path="/thank-you"
        noindex
      />
      <section className="section wrap thanks">
        <Reveal>
          <Eyebrow index="—">Received</Eyebrow>
        </Reveal>
        <Reveal as="h1" className="page-head__title" delay={80}>
          Your request is in.
        </Reveal>
        <Reveal as="p" className="page-head__lead measure" delay={160}>
          We read every enquiry ourselves — there is no queue and no account manager in between.
          Expect a reply within two working days to arrange your call.
        </Reveal>
        <TickedRule className="page-head__rule" />

        <Reveal className="thanks__next" delay={200}>
          <p className="thanks__next-label text-secondary">While you wait</p>
          <div className="thanks__actions">
            <Link
              to="/work"
              className="btn"
              onClick={() => track('cta_click', { location: 'thank_you_work' })}
            >
              Read the case studies
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <a
              href={`https://wa.me/${contact.phoneHref.replace('+', '')}`}
              className="link-underline"
              target="_blank"
              rel="noopener"
              onClick={() => track('whatsapp_click', { location: 'thank_you' })}
            >
              Or message us on WhatsApp
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
