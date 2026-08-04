import { faq } from '@/data/faq';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';

/**
 * FAQ accordion. Built on native <details>/<summary> so it is keyboard
 * accessible, screen-reader correct, and works with JS disabled — no ARIA
 * bookkeeping of our own.
 *
 * Renders nothing while `faq` is empty (see src/data/faq.ts for why).
 */
export function Faq({ index = '09' }: { index?: string }) {
  if (faq.length === 0) return null;

  return (
    <section className="section" id="faq" aria-labelledby="faq-label">
      <div className="wrap">
        <div className="band__head">
          <Reveal>
            <Eyebrow index={index} id="faq-label">
              FAQs
            </Eyebrow>
          </Reveal>
          <Reveal as="h2" className="band__title" delay={80}>
            Questions, answered
          </Reveal>
        </div>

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
    </section>
  );
}
