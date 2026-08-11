import { WhyIntro } from './WhyScalesy';
import { FrameworkPanel } from './GrowthFramework';

/**
 * The reference's 40/60 split band: "More Than An Agency" with its checklist
 * on the left, the five-step growth system panel on the right.
 */
export function GrowthSplit() {
  return (
    <section className="section" aria-label="Why Scalesy, and how we work">
      <div className="wrap split">
        <WhyIntro />
        <FrameworkPanel />
      </div>
    </section>
  );
}
