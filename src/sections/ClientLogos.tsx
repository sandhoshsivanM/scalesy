import { clients, clientsNote } from '@/data/clients';

// Continuous monochrome marquee, pause on hover, faded edges. The row is
// duplicated so the translateX loop is seamless. Motion is CSS-only and pauses
// under reduced-motion.
//
// Typographic rather than logo-based: no client logo files exist, and drawing
// approximations of real brands' marks would misrepresent them.
export function ClientLogos() {
  const row = [...clients, ...clients];
  return (
    <section className="clients" aria-labelledby="clients-label">
      <div className="wrap">
        <p className="clients__label eyebrow" id="clients-label">
          {clientsNote}
        </p>
      </div>

      {/* The marquee duplicates every name, so it is hidden from assistive tech;
          the real list is exposed visually-hidden below. */}
      <div className="clients__marquee" aria-hidden="true">
        <div className="clients__track">
          {row.map((name, i) => (
            <span className="clients__item" key={`${name}-${i}`}>
              {name}
              <span className="clients__sep">✦</span>
            </span>
          ))}
        </div>
      </div>

      <ul className="visually-hidden">
        {clients.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}
