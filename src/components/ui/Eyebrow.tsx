import type { ReactNode } from 'react';

interface EyebrowProps {
  /** Section numeral. Interior pages still use it; the homepage does not. */
  index?: string;
  children: ReactNode;
  id?: string;
  className?: string;
  /** `center` mirrors the leading hairline so the label balances over a centred title. */
  align?: 'start' | 'center';
  /** Gold is the default; `muted` steps it back to secondary text. */
  tone?: 'accent' | 'muted';
}

/** Gold tick label. Mirrors `.eyebrow` and its modifiers in global.css. */
export function Eyebrow({
  index,
  children,
  id,
  className = '',
  align = 'start',
  tone = 'accent',
}: EyebrowProps) {
  const classes = [
    'eyebrow',
    index !== undefined ? 'eyebrow--index' : '',
    align === 'center' ? 'eyebrow--center' : '',
    tone === 'muted' ? 'eyebrow--muted' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <p className={classes} id={id}>
      {index !== undefined && (
        <>
          <span>{index}</span>&nbsp;&nbsp;
        </>
      )}
      {children}
    </p>
  );
}
