import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { partnerHeadline, partnerHeadlineEmphasis, partnerPoints } from '@/data/partner';

/**
 * "More Than An Agency. We're Your Growth Partner." — the left half of the
 * split band, matching the layout reference: eyebrow, two-line headline with
 * the second line accented, a tick-list of differentiators, and a graphic
 * beside it.
 *
 * This replaced a two-card "what most agencies do / what Scalesy does"
 * comparison. The reference has one checklist, not a contrast pair, and the
 * comparison's own points are carried in the list (see src/data/partner.ts).
 */
export function WhyIntro() {
  return (
    <div id="why" aria-labelledby="why-label">
      <div className="band__head">
        <Reveal>
          <Eyebrow id="why-label">Why Scalesy?</Eyebrow>
        </Reveal>
        <Reveal as="h2" className="band__title" delay={80}>
          {partnerHeadline}
          <span className="band__title-em">{partnerHeadlineEmphasis}</span>
        </Reveal>
      </div>

      {/* The reference sets a 3D rendered illustration beside this list. There
          is no equivalent asset, and the small chart that stood in for it read
          as an orphan floating mid-column — so the list takes the full panel
          in two columns instead, which is also what fills the height beside
          the framework card. */}
      <ul className="ticklist ticklist--2col">
        {partnerPoints.map((p, i) => (
          <Reveal as="li" className="ticklist__item" delay={140 + i * 45} key={p}>
            <span className="ticklist__mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2">
                <path d="m5 13 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>{p}</span>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
