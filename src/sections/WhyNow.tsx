import { whyNow } from '@/data/whyNow';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';

/** "Why Work With Us Now" — four numbered reason cards, 2x2. */
export function WhyNow({ index = '08' }: { index?: string }) {
  return (
    <section className="section" id="why-now" aria-labelledby="why-now-label">
      <div className="wrap">
        <div className="band__head">
          <Reveal>
            <Eyebrow index={index} id="why-now-label">
              Why Now
            </Eyebrow>
          </Reveal>
          <Reveal as="h2" className="band__title" delay={80}>
            Why Work With Us Now
          </Reveal>
        </div>

        <div className="card-grid card-grid--2">
          {whyNow.map((r, i) => (
            <Reveal className="card card--pad-lg whynow__card" delay={140 + i * 70} key={r.n}>
              <div className="whynow__head">
                <span className="card__icon card__icon--badge">
                  <Icon name={r.icon} />
                </span>
                <h3 className="card__title">{r.title}</h3>
              </div>
              <p className="card__body">{r.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
