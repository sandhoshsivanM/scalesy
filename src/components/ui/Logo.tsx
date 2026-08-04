import { Link } from 'react-router-dom';
import { asset } from '@/lib/paths';

interface LogoProps {
  variant?: 'header' | 'footer';
  /** Set false for a wordmark-only lockup. */
  mark?: boolean;
}

/**
 * The Scalesy lockup: the gold measuring-tape "S" mark beside a live-text
 * wordmark — the same pairing used on every page of the business portfolio.
 *
 * The wordmark stays live text rather than becoming part of an image: it is
 * crisp at any size, recolours with the theme, and keeps the company name in
 * the DOM for search and screen readers. The mark carries the alt text, so the
 * word is marked aria-hidden to avoid announcing "Scalesy" twice.
 */
export function Logo({ variant = 'header', mark = true }: LogoProps) {
  const content = (
    <>
      {mark && (
        <img
          className="logo__mark"
          src={asset('/brand/scalesy-mark-sm.png')}
          alt="Scalesy"
          width="111"
          height="160"
          decoding="async"
        />
      )}
      <span className="logo__word" aria-hidden={mark || undefined}>
        SCALESY<span className="logo__dot">.</span>
      </span>
    </>
  );

  if (variant === 'footer') {
    return <span className="logo logo--footer">{content}</span>;
  }
  return (
    <Link to="/" className="logo" aria-label="Scalesy — home">
      {content}
    </Link>
  );
}
