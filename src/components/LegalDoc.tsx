import { Eyebrow } from './ui/Eyebrow';
import { Reveal } from './ui/Reveal';
import { TickedRule } from './ui/TickedRule';
import type { LegalDocument } from '@/data/legal';

/**
 * Shared layout for /privacy and /terms. Reuses the `page-head` treatment from
 * Insights and Work so the legal pages sit inside the design system rather than
 * looking like a bolted-on document — but drops SplitTextReveal: a legal notice
 * should read plainly, not perform.
 */
export function LegalDoc({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <header className="page-head wrap">
        <Reveal>
          <Eyebrow index="—">Legal</Eyebrow>
        </Reveal>
        <Reveal as="h1" className="page-head__title">
          {doc.title}
        </Reveal>
        <Reveal as="p" className="page-head__lead measure" delay={120}>
          {doc.lead}
        </Reveal>
        <TickedRule className="page-head__rule" />
      </header>

      <section className="section wrap legal">
        <p className="legal__updated text-secondary">Last updated {doc.updated}</p>
        {doc.sections.map((section, i) => (
          <Reveal key={section.heading} as="article" className="legal__section" delay={i * 40}>
            <h2 className="legal__heading">{section.heading}</h2>
            {section.body.map((para) => (
              <p key={para} className="legal__body measure">
                {para}
              </p>
            ))}
            {section.list && (
              <ul className="legal__list measure">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </section>
    </>
  );
}
