import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { framework } from '@/data/framework';
import { sections } from '@/data/sections';
import { useReveal } from '@/hooks/useReveal';

/**
 * "A Proven 5-Step Growth System" — the portfolio's five stages, verbatim, as a
 * horizontal rail of circular badges on a ticked connector.
 *
 * The right half of the GrowthSplit band, so it renders no <section> of its
 * own. Content lives in src/data/framework.ts.
 */
export function FrameworkPanel() {
  // The connector draws once when the rail enters view (see .rail__track::before
  // in components.css). It used to be a GSAP scroll-scrub, which left the line
  // permanently half-drawn if the reader landed mid-section — a reveal-driven
  // CSS transition always completes and needs no GSAP here at all.
  const railRef = useReveal<HTMLDivElement>();

  return (
    <div className="card card--pad-lg" id="framework" aria-labelledby="framework-label">
      <div className="band__head">
        <Reveal>
          <Eyebrow id="framework-label" tone="accent">
            {sections.framework.eyebrow}
          </Eyebrow>
        </Reveal>
        <Reveal as="h2" className="band__title" delay={80}>
          {sections.framework.title}
        </Reveal>
        <Reveal as="p" className="band__lead" delay={140}>
          {sections.framework.lead}
        </Reveal>
      </div>

      {/* The revealed element is the outer div; the <ol> is the track, so the
          list contains only <li> children as the spec requires. */}
      <div className="rail" ref={railRef}>
        <ol className="rail__track">
          {framework.map((s, i) => (
            <Reveal as="li" className="rail__step" delay={160 + i * 70} key={s.n}>
              <span className="rail__badge">
                <Icon name={s.icon} />
              </span>
              <h3 className="rail__title">
                <span className="rail__n">{s.n}.</span> {s.title}
              </h3>
              <p className="rail__body">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  );
}
