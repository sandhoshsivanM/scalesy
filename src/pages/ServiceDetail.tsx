import { Link, useParams } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { serviceSchema, breadcrumbSchema } from '@/lib/schema';
import { services, serviceBySlug, relatedWorkFor } from '@/data/services';
import { contact } from '@/data/contact';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { SplitTextReveal } from '@/components/ui/SplitTextReveal';
import { Icon } from '@/components/ui/Icon';
import { track } from '@/lib/analytics';
import NotFound from './NotFound';

/**
 * One service, at /services/<slug>. Structurally a sibling of WorkDetail —
 * masthead, body sections, a cross-link block, then the next item — so the two
 * interior page types read as one family.
 *
 * The cross-link to case studies that used this service is the point: it is
 * what turns six isolated pages into an internally linked set, and it is where
 * most of the search value lives.
 */
export default function ServiceDetail() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);
  if (!service) return <NotFound />;

  const i = services.findIndex((s) => s.slug === service.slug);
  const next = services[(i + 1) % services.length];
  const related = relatedWorkFor(service);

  return (
    <>
      <Seo
        title={service.seoTitle || `${service.title} — Scalesy`}
        description={service.seoDescription || service.summary}
        path={`/services/${service.slug}`}
        jsonLd={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <article className="project">
        <header className="project-head wrap">
          <Link to="/services" className="link-underline project-head__back">
            ← All services
          </Link>
          <Reveal>
            <Eyebrow index="—">What we do</Eyebrow>
          </Reveal>
          <SplitTextReveal as="h1" className="project-head__title" lines={[service.title]} />
          <Reveal as="p" className="project-head__intro measure" delay={160}>
            {service.intro || service.summary}
          </Reveal>
        </header>

        <div className="wrap">
          <Reveal className="card card--gold card--pad-lg service-detail__mark" delay={220}>
            <span className="card__icon card__icon--tint">
              <Icon name={service.icon} />
            </span>
            <p className="card__body">{service.summary}</p>
          </Reveal>
        </div>

        {service.sections.length > 0 && (
          <div className="wrap">
            <div className="project-body">
              {service.sections.map((s, idx) => (
                <Reveal as="section" className="project-block" delay={idx * 60} key={s.heading}>
                  <h2 className="project-block__heading">{s.heading}</h2>
                  <p className="project-block__body">{s.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* Only rendered when a case study actually lists this service — an
            empty "related work" strip would advertise the gap. */}
        {related.length > 0 && (
          <section className="section wrap service-related">
            <Reveal>
              <Eyebrow index="—">Where this has worked</Eyebrow>
            </Reveal>
            <div className="card-grid card-grid--3 service-related__grid">
              {related.map((project, idx) => (
                <Reveal delay={idx * 60} key={project.slug}>
                  <Link to={`/work/${project.slug}`} className="card card--pad-lg service-related__card">
                    <p className="case-card__metric">{project.metric}</p>
                    <p className="case-card__metric-label">{project.metricLabel}</p>
                    <h3 className="card__title service-related__name">{project.name}</h3>
                    <p className="card__body">{project.excerpt}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <section className="section wrap service-cta">
          <Reveal>
            <h2 className="service-cta__title">Is this what you need?</h2>
            <p className="service-cta__body measure text-secondary">{contact.scarcity}</p>
            <Link
              to="/contact"
              className="btn"
              onClick={() => track('cta_click', { location: 'service_page', service: service.title })}
            >
              Book a free strategy call
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </Reveal>
        </section>

        <div className="wrap project-next">
          <Link to={`/services/${next.slug}`} className="project-next__link">
            <span className="project-next__label">Next service</span>
            <span className="project-next__name">{next.title}</span>
            <span className="project-next__arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </article>
    </>
  );
}
