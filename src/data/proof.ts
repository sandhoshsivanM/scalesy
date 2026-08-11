// SCALESY — Results snapshot (the stat bar, and the hero dashboard's KPI row).
//
// EDITED IN THE GOOGLE SHEET, not here. See docs/CONTENT.md.
// `src/data/generated/metrics.json` is written by scripts/sync-content.mjs and
// committed, so the build never touches the network.
//
// Every figure must be one Scalesy can actually stand behind — the sheet's
// header row says so, and the sync script rejects a row with no value or label.
import type { ProofFigure } from './types';
import figures from './generated/metrics.json';

interface SheetFigure extends ProofFigure {
  /** Sheet's "hero" column — show this one in the hero dashboard's KPI row. */
  hero?: boolean;
}

export const proof: { figures: ProofFigure[] } = {
  figures: figures as SheetFigure[],
};

/**
 * The four figures shown in the hero dashboard's KPI row.
 *
 * Driven by the sheet's `hero` column rather than a hard-coded list of ids.
 * That list used to `throw` when an id was missing, which meant renaming a
 * metric in the sheet could break the whole build — now the worst case is a
 * silent fallback to the first four rows.
 *
 * These are LIFETIME portfolio results, so the panel's range chip reads "To
 * date" and never a rolling window.
 */
const flagged = (figures as SheetFigure[]).filter((f) => f.hero);
export const heroFigures: ProofFigure[] = (flagged.length ? flagged : (figures as SheetFigure[])).slice(0, 4);

/** Display face for a figure — the same string the count-up settles on. */
export function figureValue(f: ProofFigure): string {
  if (f.value) return f.value;
  const n = f.pad ? String(f.count ?? 0).padStart(f.pad, '0') : String(f.count ?? 0);
  return `${f.prefix ?? ''}${n}${f.suffix ?? ''}`;
}
