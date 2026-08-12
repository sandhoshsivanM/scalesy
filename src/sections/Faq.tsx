import { faq } from '@/data/faq';
import { sections } from '@/data/sections';
import { Reveal } from '@/components/ui/Reveal';

/**
 * FAQ accordion. Built on native <details>/<summary> so it is keyboard
 * accessible, screen-reader correct, and works with JS disabled — no ARIA
 * bookkeeping of our own.
 *
 * The left half of the FaqCta row, so it renders no <section> of its own.
 * Returns null while `faq` is empty (see src/data/faq.ts for why) — FaqCta
 * checks the same condition and goes full-width rather than leaving a hole.
 */
export function FaqPanel() {
  if (faq.length === 0) return null;

  return (
    <div id="faq" aria-labelledby="faq-label">
      <Reveal as="h2" className="faq-panel__title" id="faq-label">
        {sections.faq.title}
      </Reveal>

      <div className="faq">
        {faq.map((item, i) => (
          <Reveal delay={120 + i * 60} key={item.q}>
            <details className="faq__item">
              <summary className="faq__q">
                <span>{item.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="faq__a text-secondary">{item.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
