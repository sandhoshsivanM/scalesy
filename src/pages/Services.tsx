import { Link } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { breadcrumbSchema } from '@/lib/schema';
import { services } from '@/data/services';
import { sections } from '@/data/sections';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { SplitTextReveal } from '@/components/ui/SplitTextReveal';
import { TickedRule } from '@/components/ui/TickedRule';
import { Icon } from '@/components/ui/Icon';

/**
 * The services index. The homepage band (FeaturedServices) is the same six
 * cards; this page exists so the set has a URL of its own to rank and to
 * breadcrumb from, and so the footer's service list has somewhere to point.
 */
export default function Services() {
  return (
    <>
      <Seo
        title="Growth Marketing Services in Chennai — Scalesy"
        description="Six disciplines run as one system: performance marketing, SEO, AI automation, content, landing pages and reporting — awareness through to sales."
        path="/services"
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <header className="page-head wrap">
        <Reveal>
          <Eyebrow index="—">{sections.services.eyebrow}</Eyebrow>
        </Reveal>
        <SplitTextReveal
          as="h1"
          className="page-head__title"
          lines={['Six disciplines,', 'run as one system.']}
        />
        <Reveal as="p" className="page-head__lead measure" delay={160}>
          {sections.services.lead}
        </Reveal>
        <TickedRule className="page-head__rule" />
      </header>

      <section className="section wrap">
        <div className="card-grid card-grid--3">
          {services.map((s, i) => (
            <Reveal delay={i * 60} key={s.slug}>
              <Link to={`/services/${s.slug}`} className="card card--pad-lg service-card">
                <span className="card__icon card__icon--tint">
                  <Icon name={s.icon} />
                </span>
                <h2 className="card__title">{s.title}</h2>
                <p className="card__body">{s.summary}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
