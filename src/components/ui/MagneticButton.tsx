import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useMagnetic } from '@/hooks/useMagnetic';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  /** internal route (Link) */
  to?: string;
  /** external / mailto / tel */
  href?: string;
  strength?: number;
  ariaLabel?: string;
  /** Fires before navigation — used for CTA analytics. */
  onClick?: () => void;
}

/**
 * A CTA/link with a subtle magnetic pull toward the pointer (desktop, fine
 * pointer, no reduced-motion only — the hook is a no-op otherwise). Renders a
 * router <Link> for `to`, an <a> for `href`.
 */
export function MagneticButton({
  children,
  className,
  to,
  href,
  strength = 0.35,
  ariaLabel,
  onClick,
}: MagneticProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  useMagnetic(ref, { strength });

  if (to) {
    return (
      <Link ref={ref} to={to} className={className} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <a
      ref={ref}
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClick={onClick}
      {...(href?.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
    >
      {children}
    </a>
  );
}
