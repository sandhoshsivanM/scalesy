// SCALESY — the bar of figures, and the hero dashboard's KPI row.
// EDITED IN THE GOOGLE SHEET (`metrics` tab). See docs/CONTENT.md.
//
// Every figure is a public claim about the business — the sheet's header row
// says so, and the sync rejects a row with no value or label.
import type { ProofFigure } from './types';
import raw from './generated/metrics.json';

interface SheetFigure extends ProofFigure {
  /** The sheet's `hero` column — show this one in the hero dashboard. */
  hero?: boolean;
}

const figures = raw as SheetFigure[];

export const proof: { figures: ProofFigure[] } = { figures };

/**
 * The four figures in the hero dashboard's KPI row.
 *
 * Driven by the sheet's `hero` column rather than a hard-coded list of ids.
 * That list used to `throw` when an id was missing, so renaming a metric in
 * the sheet could break the whole build — now the worst case is a silent
 * fallback to the first four rows.
 */
const flagged = figures.filter((f) => f.hero);
export const heroFigures: ProofFigure[] = (flagged.length ? flagged : figures).slice(0, 4);

/** Display face for a figure — the same string the count-up settles on. */
export function figureValue(f: ProofFigure): string {
  if (f.value) return f.value;
  const n = f.pad ? String(f.count ?? 0).padStart(f.pad, '0') : String(f.count ?? 0);
  return `${f.prefix ?? ''}${n}${f.suffix ?? ''}`;
}
