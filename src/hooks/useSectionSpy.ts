import { useEffect, useState } from 'react';

/**
 * Reports which of `ids` is the section currently being read, so the header
 * can highlight it. Returns `'top'` when the reader is above the first
 * section, and `null` when spying is disabled.
 *
 * A narrow horizontal band is defined across the middle of the viewport via
 * rootMargin; whichever section overlaps that band is the active one. This is
 * cheaper and steadier than measuring every section on every scroll event —
 * there is no scroll listener at all.
 *
 * SSR-safe: no observer is created until the effect runs on the client, and
 * the initial return value is stable between server and first client render.
 */
export function useSectionSpy(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  // Join so the effect re-runs when the actual id list changes, not when the
  // caller happens to build a new array with the same contents.
  const key = ids.join(',');

  useEffect(() => {
    if (ids.length === 0) {
      setActive(null);
      return;
    }

    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (els.length === 0) return;

    const visible = new Set<string>();

    const pick = () => {
      if (visible.size === 0) {
        // Nothing in the band: above the first section, or between two of
        // them. Fall back to the last section whose top has been passed.
        const y = window.scrollY + window.innerHeight * 0.4;
        let current: string | null = 'top';
        for (const el of els) {
          if (el.offsetTop <= y) current = el.id;
        }
        setActive(current);
        return;
      }
      // More than one can overlap the band; the one nearest the top wins.
      let best: HTMLElement | null = null;
      for (const el of els) {
        if (!visible.has(el.id)) continue;
        if (!best || el.offsetTop < best.offsetTop) best = el;
      }
      setActive(best ? best.id : 'top');
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        pick();
      },
      // A band across the middle of the viewport. The top inset clears the
      // sticky header so a section counts as "current" once it is genuinely
      // in view, not the instant its first pixel appears under the bar.
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
    );

    els.forEach((el) => io.observe(el));
    pick();

    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}
