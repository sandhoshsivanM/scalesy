/**
 * SCALESY — inline icon set.
 *
 * Deliberately drawn rather than pulled from a library: the identity is a
 * measurement/precision language, so these are built from the same vocabulary
 * as the brand graphics (GrowthPlot, MeasureScale) — hairline strokes, square
 * caps, geometric construction. No fills, gradients, glow, or rounded
 * "friendly" shapes, and no runtime dependency.
 *
 * Stroke is `currentColor`, so an icon inherits gold/ink/secondary from
 * whatever it sits in and flips with the theme for free.
 */

export type IconName =
  // services
  | 'target'
  | 'search'
  | 'social'
  | 'content'
  | 'organic'
  | 'paid'
  | 'automation'
  | 'page'
  | 'analytics'
  // framework
  | 'audit'
  | 'strategy'
  | 'creative'
  | 'launch'
  | 'scale'
  // why now
  | 'founder'
  | 'team'
  | 'focus'
  | 'early'
  // contact / social
  | 'instagram'
  | 'mail'
  | 'phone'
  | 'pin';

interface IconProps {
  name: IconName;
  className?: string;
  /** Decorative by default — the adjacent heading already names the concept. */
  title?: string;
}

const paths: Record<IconName, JSX.Element> = {
  // Concentric squares closing on a centre mark — targeting.
  target: (
    <>
      <rect x="3" y="3" width="18" height="18" />
      <rect x="8" y="8" width="8" height="8" />
      <path d="M12 1v3M12 20v3M1 12h3M20 12h3" />
    </>
  ),
  // Magnifier over a baseline — query against an index.
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 21 21" />
      <path d="M7 10.5h7" />
    </>
  ),
  // Overlapping message frames — conversation at scale.
  social: (
    <>
      <path d="M3 4h13v9H8l-5 4V4Z" />
      <path d="M8 8h13v9l-4-3" />
    </>
  ),
  // Stacked sheets with a rule — an editorial system.
  content: (
    <>
      <rect x="3" y="3" width="14" height="18" />
      <path d="M7 8h6M7 12h6M7 16h3" />
      <path d="M17 6h4v15H8" />
    </>
  ),
  // Ascending ticks growing from a baseline — compounding reach.
  organic: (
    <>
      <path d="M3 21h18" />
      <path d="M6 21v-5M11 21v-9M16 21v-13M21 21v-17" />
    </>
  ),
  // Coin on a rising vector — budget deployed behind evidence.
  // Kept to three marks: at 24px a coin with currency detail turned to mud.
  paid: (
    <>
      <circle cx="7" cy="7" r="4" />
      <path d="M4 21 21 4" />
      <path d="M14 4h7v7" />
    </>
  ),
  // Processing node with branch lines running out of it — a workflow that
  // continues without a hand on it.
  automation: (
    <>
      <rect x="8" y="8" width="8" height="8" />
      <path d="M12 2v6M12 16v6" />
      <path d="M2 12h6M16 12h6" />
      <rect x="2" y="2" width="3" height="3" />
      <rect x="19" y="19" width="3" height="3" />
    </>
  ),
  // Browser frame with a headline block and a call-to-action bar.
  page: (
    <>
      <rect x="3" y="3" width="18" height="18" />
      <path d="M3 8h18" />
      <path d="M7 12h10" />
      <rect x="7" y="15.5" width="7" height="3" />
    </>
  ),
  // Bar series inside axes — measurement, reported.
  analytics: (
    <>
      <path d="M3 3v18h18" />
      <rect x="7" y="12" width="3" height="6" />
      <rect x="12" y="8" width="3" height="10" />
      <rect x="17" y="4" width="3" height="14" />
    </>
  ),
  // Clipboard with a checked line — the opening study.
  audit: (
    <>
      <rect x="4" y="4" width="16" height="17" />
      <path d="M9 2h6v4H9z" />
      <path d="M8 11l2 2 4-4" />
      <path d="M8 17h8" />
    </>
  ),
  // Branching route — the funnel mapped out.
  strategy: (
    <>
      <path d="M4 20V8h7V4" />
      <path d="M11 12h9" />
      <rect x="2" y="20" width="4" height="2" />
      <rect x="9" y="2" width="4" height="2" />
      <rect x="20" y="10" width="3" height="4" />
    </>
  ),
  // Play mark in a frame — creative and campaign media.
  // Was a boxed diagonal arrow, which read as a near-duplicate of `launch`
  // when the two sat side by side in the framework row.
  creative: (
    <>
      <rect x="3" y="4" width="18" height="16" />
      <path d="M10 9l5 3-5 3V9Z" />
      <path d="M3 8h18" />
    </>
  ),
  // Vector leaving a launch rule — going live.
  launch: (
    <>
      <path d="M3 21h18" />
      <path d="M6 18 18 6" />
      <path d="M11 6h7v7" />
      <path d="M4 14l3 3" />
    </>
  ),
  // Plotted line rising across a grid — measure, then scale.
  scale: (
    <>
      <path d="M3 3v18h18" />
      <path d="m6 16 4-4 3 3 5-7" />
      <path d="M14 8h4v4" />
    </>
  ),
  // Single figure — direct access.
  founder: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2" />
    </>
  ),
  // Small group — a deliberate team.
  team: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 20v-1.5A4.5 4.5 0 0 1 6.5 14h5A4.5 4.5 0 0 1 16 18.5V20" />
      <path d="M16 5.5a3.5 3.5 0 0 1 0 7" />
      <path d="M18 14a4.5 4.5 0 0 1 4 4.5V20" />
    </>
  ),
  // Funnel narrowing to a few — limited clients.
  focus: (
    <>
      <path d="M3 4h18l-7 8v8l-4-2v-6L3 4Z" />
    </>
  ),
  // Dial turned early — the early-stage window.
  early: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l4 2" />
      <path d="M12 1v2" />
    </>
  ),
  // Framed lens with a corner mark. Drawn from scratch in the house geometry
  // rather than imported — nominative use, linked to the real account.
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" />
      <circle cx="12" cy="12" r="4.5" />
      <rect x="16.2" y="5.8" width="1.6" height="1.6" />
    </>
  ),
  // Envelope with its fold — direct mail.
  mail: (
    <>
      <rect x="2.5" y="5" width="19" height="14" />
      <path d="m2.5 6.5 9.5 7 9.5-7" />
    </>
  ),
  // Handset body with speaker and key rules.
  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" />
      <path d="M10 5h4M10 19h4" />
    </>
  ),
  // Locator narrowing to a point, with a square centre mark.
  pin: (
    <>
      <path d="M12 22 5 11a7 7 0 1 1 14 0Z" />
      <rect x="9.5" y="7.5" width="5" height="5" />
    </>
  ),
};

export function Icon({ name, className = '', title }: IconProps) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
    >
      {title && <title>{title}</title>}
      {paths[name]}
    </svg>
  );
}
