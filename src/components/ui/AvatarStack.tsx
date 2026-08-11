interface AvatarStackProps {
  /** Names to monogram. Only the first `max` are drawn. */
  names: string[];
  /** True total, used for the trailing chip. Defaults to `names.length`. */
  total?: number;
  max?: number;
  className?: string;
}

/**
 * Overlapping monogram circles — the reference's client-avatar strip.
 *
 * Deliberately NOT photography: the portfolio ships no client portraits, and
 * stock faces standing in for real clients would misrepresent them. The
 * trailing chip reports the true remaining count rather than a rounded claim.
 */
function monogram(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function AvatarStack({ names, total, max = 4, className = '' }: AvatarStackProps) {
  const shown = names.slice(0, max);
  const remaining = (total ?? names.length) - shown.length;

  return (
    <div className={`avatar-stack ${className}`.trim()}>
      {shown.map((name) => (
        // The names are already listed in full elsewhere on the page, so the
        // circles are decorative — no duplicated announcement for screen readers.
        <span className="avatar" key={name} aria-hidden="true">
          {monogram(name)}
        </span>
      ))}
      {remaining > 0 && (
        <span className="avatar avatar--more" aria-hidden="true">
          +{remaining}
        </span>
      )}
    </div>
  );
}
