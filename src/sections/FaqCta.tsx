import { Link } from 'react-router-dom';
import { faq } from '@/data/faq';
import { clients } from '@/data/clients';
import { cta } from '@/data/cta';
import { Reveal } from '@/components/ui/Reveal';
import { AvatarStack } from '@/components/ui/AvatarStack';
import { FaqPanel } from './Faq';
import { track } from '@/lib/analytics';

/**
 * The reference's closing row: FAQ accordion on the left, dark CTA card on
 * the right.
 *
 * `faq` is empty by design, so the row must collapse to a full-width CTA
 * rather than rendering a two-column grid with an empty left cell. Fill
 * src/data/faq.ts and the split appears with no code change.
 *
 * The reference's CTA card carries a glowing 3D rocket and "Join 50+ brands".
 * Neither ships: the render is the one aesthetic the brand system still rules
 * out, and the client count is seven, not fifty.
 */
export function FaqCta() {
  const hasFaq = faq.length > 0;

  return (
    <section className="section" aria-label="Questions and next steps">
      <div className={`wrap faq-cta ${hasFaq ? '' : 'faq-cta--solo'}`.trim()}>
        {hasFaq && <FaqPanel />}

        <Reveal className="card card--ink on-ink cta-card" delay={hasFaq ? 120 : 0}>
          <h2 className="cta-card__title">{cta.title}</h2>
          <p className="cta-card__body">{cta.body}</p>
          <Link
            to="/contact"
            className="btn cta-card__btn"
            onClick={() => track('cta_click', { location: 'faq_cta_card' })}
          >
            {cta.button}{' '}
            <span className="btn__arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <div className="cta-card__foot">
            <AvatarStack names={clients} />
            <span className="cta-card__foot-note">{cta.note}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
