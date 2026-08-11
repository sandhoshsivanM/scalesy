import { clients, clientsNote } from '@/data/clients';
import { Reveal } from '@/components/ui/Reveal';

/**
 * Client bar — a static centred row.
 *
 * The continuously side-scrolling marquee is gone. A row that never stops
 * moving is hard to read, pulls the eye away from the sections around it, and
 * needed an aria-hidden duplicate track plus a visually-hidden shadow list to
 * stay accessible. This row IS the readable list, so all of that goes with it.
 *
 * Typographic rather than logo-based: no client logo files exist, and drawing
 * approximations of real brands' marks would misrepresent them.
 *
 * The reference's heading reads "Trusted by 50+ Brands Across India". There is
 * no support for 50 anywhere — clients.ts holds seven names and the portfolio
 * claims "5+ brands scaled" — so the heading states what is actually true.
 */
export function ClientLogos() {
  return (
    <section className="clients" aria-labelledby="clients-label">
      <div className="wrap">
        <Reveal as="h2" className="clients__title" id="clients-label">
          {clientsNote}
        </Reveal>

        <Reveal as="ul" className="clients__row" delay={80}>
          {clients.map((name) => (
            <li className="clients__name" key={name}>
              {name}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
