// SCALESY — write the current committed content back out as CSV, one file per
// tab, so the Google Sheet can be created by importing rather than typed by
// hand. Round-trips through the exact column names scripts/sync-content.mjs
// reads, so an import → publish cycle is a no-op.
//
// Usage:  node scripts/export-sheet-template.mjs

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const IN = join(ROOT, 'src/data/generated');
const OUT = join(ROOT, 'docs/sheet-template');
const read = (f) => JSON.parse(readFileSync(join(IN, f), 'utf8'));

/** Quote only when needed, and double any embedded quotes (RFC 4180). */
const cell = (v) => {
  const s = v === undefined || v === null ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const toCsv = (headers, rows) =>
  [headers.join(','), ...rows.map((r) => headers.map((h) => cell(r[h])).join(','))].join('\n') + '\n';

mkdirSync(OUT, { recursive: true });

// ---- clients -------------------------------------------------------------
const clients = read('clients.json');
writeFileSync(
  join(OUT, 'clients.csv'),
  // `note` is the section heading; only the first row's value is read.
  toCsv(['name', 'note'], clients.names.map((name, i) => ({ name, note: i === 0 ? clients.note : '' }))),
);

// ---- metrics -------------------------------------------------------------
const metrics = read('metrics.json');
writeFileSync(
  join(OUT, 'metrics.csv'),
  toCsv(
    ['value', 'label', 'short', 'sub', 'icon', 'hero'],
    metrics.map((f) => ({
      // Rebuild the display string the editor should see and type.
      value: f.value ?? `${f.count ?? ''}${f.suffix ?? ''}`,
      label: f.label,
      short: f.short,
      sub: f.sub,
      icon: f.icon,
      hero: f.hero ? 'yes' : '',
    })),
  ),
);

// ---- case studies --------------------------------------------------------
const work = read('case-studies.json');
const section = (p, heading) => p.sections?.find((s) => s.heading === heading)?.body ?? '';
writeFileSync(
  join(OUT, 'case_studies.csv'),
  toCsv(
    [
      'name', 'slug', 'industry', 'location', 'year', 'services', 'excerpt', 'outcome',
      'metric1_value', 'metric1_label', 'metric2_value', 'metric2_label',
      'metric3_value', 'metric3_label', 'spark', 'intro',
      'what_we_did', 'the_numbers', 'the_result', 'featured',
    ],
    work.map((p) => ({
      name: p.name,
      slug: p.slug,
      industry: p.industry,
      location: p.location,
      year: p.year,
      services: (p.services ?? []).join(', '),
      excerpt: p.excerpt,
      outcome: p.outcome,
      metric1_value: p.metrics?.[0]?.value,
      metric1_label: p.metrics?.[0]?.label,
      metric2_value: p.metrics?.[1]?.value,
      metric2_label: p.metrics?.[1]?.label,
      metric3_value: p.metrics?.[2]?.value,
      metric3_label: p.metrics?.[2]?.label,
      spark: p.spark,
      intro: p.intro,
      what_we_did: section(p, 'What we did'),
      the_numbers: section(p, 'The numbers'),
      the_result: section(p, 'The result'),
      featured: p.featured ? 'yes' : '',
    })),
  ),
);

console.log('Wrote docs/sheet-template/{clients,metrics,case_studies}.csv');
