import { useState } from 'react';
import { testimonials } from '@/data/testimonials';
import { sections } from '@/data/sections';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { AvatarStack } from '@/components/ui/AvatarStack';

const PER_PAGE = 3;

/**
 * Three quote cards with dot pagination — the layout reference's treatment.
 *
 * Renders nothing while `testimonials` is empty, which it is on purpose (see
 * src/data/testimonials.ts: no real client quotes have been supplied, and the
 * reference's three named quotes are not Scalesy's). Drop real entries into
 * that file and this section appears with no code change.
 *
 * useState sits above the empty guard so the hook order is stable and the
 * prerendered markup is deterministic.
 */
export function Testimonials() {
  const [page, setPage] = useState(0);

  if (testimonials.length === 0) return null;

  const pages = Math.ceil(testimonials.length / PER_PAGE);
  const shown = testimonials.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <section className="section testimonials on-ink" aria-labelledby="testimonials-label">
      <div className="wrap testimonials__inner">
        <div className="band__head band__head--center">
          <Reveal>
            <Eyebrow id="testimonials-label" align="center" tone="accent">
              {sections.testimonials.eyebrow}
            </Eyebrow>
          </Reveal>
          <Reveal as="h2" className="band__title" delay={80}>
            {sections.testimonials.title}
          </Reveal>
        </div>

        <div className="card-grid card-grid--3">
          {/* Keyed on the quote, not the name: two clients can share a first
              name, and the placeholder entries currently all do. */}
          {shown.map((t, i) => (
            <Reveal delay={140 + i * 70} key={t.quote}>
              <blockquote className="card card--pad-lg testi-card">
                <span className="testi-card__mark" aria-hidden="true">
                  &ldquo;
                </span>
                <p className="testi-card__body">{t.quote}</p>
                <footer className="testi-card__cite">
                  <AvatarStack names={[t.name]} max={1} />
                  <span>
                    <span className="testi-card__name">{t.name}</span>
                    <br />
                    <span className="testi-card__role">
                      {t.role}, {t.company}
                    </span>
                  </span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>

        {pages > 1 && (
          <div className="dots">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                className="dots__dot"
                aria-current={i === page ? 'true' : undefined}
                aria-label={`Show testimonials ${i + 1} of ${pages}`}
                onClick={() => setPage(i)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
