import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { SplitTextReveal } from '@/components/ui/SplitTextReveal';
import { TickedRule } from '@/components/ui/TickedRule';
import { BookingForm } from '@/components/BookingForm';
import { contact } from '@/data/contact';

// Closing conversion section — large statement + real coordinates + the
// on-brand booking form. All contact details come from src/data/contact.ts.
// `index` is optional and undefined on the homepage, which now runs without
// section numerals. /contact still passes its own label.
export function Contact({ index }: { index?: string }) {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-label">
      <div className="wrap">
        <TickedRule />
        <div className="contact__inner">
          <div className="contact__lead">
            <Reveal>
              <Eyebrow index={index} id="contact-label">
                Contact
              </Eyebrow>
            </Reveal>
            <SplitTextReveal
              as="h2"
              className="contact__headline"
              lines={['Let’s Scale Your', 'Brand Together']}
            />
            <Reveal as="p" className="band__lead" delay={140}>
              {contact.scarcity}
            </Reveal>
            <Reveal as="dl" className="contact__coords" delay={180}>
              <div>
                <dt>Studio</dt>
                <dd>{contact.location}</dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  <a href={contact.instagram} className="link-underline" target="_blank" rel="noopener">
                    {contact.instagramHandle}
                  </a>
                </dd>
              </div>
            </Reveal>
            <Reveal className="contact__direct" delay={220}>
              <a href={`mailto:${contact.email}`} className="link-underline">
                {contact.email}
              </a>
              <a href={`tel:${contact.phoneHref}`} className="link-underline">
                {contact.phone}
              </a>
            </Reveal>
          </div>

          <Reveal className="contact__form" delay={120}>
            <BookingForm variant="full" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
