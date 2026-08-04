import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { Icon, type IconName } from '@/components/ui/Icon';

/**
 * "How We Build Growth" — the portfolio's five stages, verbatim.
 *
 * Was six invented stages (Discover/Strategize/Create/Launch/Measure/Scale)
 * rendered as a vertical GSAP-scrubbed spine. Now five real ones in a
 * 5-across card row, matching both the portfolio and the layout reference.
 */
const steps: Array<{ n: string; title: string; body: string; icon: IconName }> = [
  {
    n: '01',
    title: 'Audit',
    icon: 'audit',
    body: 'We study your brand, market, and current marketing — what’s working and what isn’t.',
  },
  {
    n: '02',
    title: 'Strategy',
    icon: 'strategy',
    body: 'We map a funnel: awareness, engagement, conversion, retention — with clear goals at each stage.',
  },
  {
    n: '03',
    title: 'Content & Ads',
    icon: 'creative',
    body: 'We build creative and campaigns designed for the specific stage of the funnel they serve.',
  },
  {
    n: '04',
    title: 'Launch',
    icon: 'launch',
    body: 'Campaigns go live across the right channels — organic and paid, working together.',
  },
  {
    n: '05',
    title: 'Optimize & Scale',
    icon: 'scale',
    body: 'We track real numbers, refine what’s working, and scale spend and content behind it.',
  },
];

export function GrowthFramework({ index = '05' }: { index?: string }) {
  return (
    <section className="section framework" id="framework" aria-labelledby="framework-label">
      <div className="wrap">
        <div className="band__head">
          <Reveal>
            <Eyebrow index={index} id="framework-label">
              How We Work
            </Eyebrow>
          </Reveal>
          <Reveal as="h2" className="band__title" delay={80}>
            How We Build Growth
          </Reveal>
          <Reveal as="p" className="band__lead" delay={140}>
            Five stages. None skipped, none reordered.
          </Reveal>
        </div>

        <ol className="card-grid card-grid--5 framework__steps">
          {steps.map((s, i) => (
            <Reveal as="li" className="card fstep" delay={160 + i * 70} key={s.n}>
              <span className="card__icon">
                <Icon name={s.icon} />
              </span>
              <span className="card__n card__n--sm">{s.n}</span>
              <div className="card__rule" />
              <h3 className="card__title">{s.title}</h3>
              <p className="card__body">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
