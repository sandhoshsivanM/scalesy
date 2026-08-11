// SCALESY — pull editable content from a Google Sheet into committed JSON.
//
// WHY IT WORKS THIS WAY
// The site build NEVER touches the network. It reads the committed JSON in
// src/data/generated/. This script is the only thing that talks to Google, it
// runs as its own GitHub Action, and it commits the result — which is what
// triggers a deploy.
//
// That separation is deliberate: a Google outage, a revoked share link or a
// typo in the sheet can never break a build or take the live site down. The
// worst case is the site keeps serving the last known-good content and the
// sync job goes red.
//
// SHEET ACCESS
// No API key, no service account. The sheet just needs "Anyone with the link
// can view", and the gviz endpoint below returns any tab as CSV by NAME —
// so nobody has to hunt for numeric gids.
//
// Usage:  SCALESY_SHEET_ID=<id> node scripts/sync-content.mjs
//         add --check to validate without writing (used by CI)

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'src/data/generated');
const CHECK_ONLY = process.argv.includes('--check');

const SHEET_ID = process.env.SCALESY_SHEET_ID;
if (!SHEET_ID) {
  console.error('SCALESY_SHEET_ID is not set. See docs/CONTENT.md.');
  process.exit(1);
}

const csvUrl = (tab) =>
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tab)}`;

/** Icon names the site actually ships. A typo here would render nothing. */
const ICONS = new Set([
  'target', 'search', 'social', 'content', 'organic', 'paid',
  'automation', 'page', 'analytics',
  'audit', 'strategy', 'creative', 'launch', 'scale',
  'founder', 'team', 'focus', 'early',
  'instagram', 'mail', 'phone', 'pin',
]);
const SPARKS = new Set(['rise', 'step', 'plateau']);

// ---------------------------------------------------------------- CSV parse

/**
 * Minimal RFC-4180 parser. Written out rather than pulled in as a dependency:
 * it is ~30 lines, and this script runs in CI where every extra install is
 * another thing that can fail.
 */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }  // escaped quote
        else quoted = false;
      } else field += c;
      continue;
    }
    if (c === '"') { quoted = true; continue; }
    if (c === ',') { row.push(field); field = ''; continue; }
    if (c === '\r') continue;
    if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; continue; }
    field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows;
}

/** CSV → array of objects keyed by the header row, trimmed, blanks dropped. */
function toRecords(csv) {
  const rows = parseCsv(csv).filter((r) => r.some((c) => c.trim() !== ''));
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim().toLowerCase());
  return rows.slice(1).map((r) => {
    const rec = {};
    headers.forEach((h, i) => { rec[h] = (r[i] ?? '').trim(); });
    return rec;
  });
}

const truthy = (v) => ['yes', 'y', 'true', '1', 'x'].includes(String(v).trim().toLowerCase());
const slugify = (s) =>
  s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 60);

async function fetchTab(tab) {
  const res = await fetch(csvUrl(tab), { redirect: 'follow' });
  if (!res.ok) throw new Error(`Tab "${tab}": HTTP ${res.status}. Is the sheet shared as "Anyone with the link can view", and is the tab named exactly "${tab}"?`);
  const text = await res.text();
  if (text.trimStart().startsWith('<')) {
    throw new Error(`Tab "${tab}" returned HTML, not CSV — the sheet is not link-viewable.`);
  }
  return toRecords(text);
}

// ------------------------------------------------------------- transformers

const problems = [];
// `row` is the zero-based data index; +2 converts to the sheet's own row
// number (1 header row, 1-based numbering). Pass null for whole-tab problems.
const fail = (tab, row, msg) =>
  problems.push(row === null ? `${tab}: ${msg}` : `${tab} row ${row + 2}: ${msg}`);

function buildClients(rows) {
  const names = [];
  rows.forEach((r, i) => {
    const name = r.name || '';
    if (!name) return fail('clients', i, 'missing "name"');
    if (names.includes(name)) return fail('clients', i, `duplicate name "${name}"`);
    names.push(name);
  });
  const note = rows.find((r) => r.note)?.note || 'Brands scaled across fashion, food & education';
  return { note, names };
}

/**
 * "40K+" → { count: 40, suffix: 'K+' } so the count-up animation still runs.
 * Anything that isn't leading-digits (e.g. "0→20K+", "Paused") is kept as a
 * literal `value` and rendered without animation.
 *
 * The decimal group is load-bearing: "3.4X" against `^(\d+)` captured just "3"
 * and left ".4X" as the suffix, so the counter ran 0.4X → 1.4X → 2.4X. ROAS
 * figures are written exactly like that, so it would have shown up fast.
 * useCountUp reads the decimal places off the number itself and animates
 * 0.0 → 3.4 correctly.
 */
function splitFigure(value) {
  const m = /^(\d+(?:\.\d+)?)(.*)$/.exec(value);
  if (!m) return { value };
  // The remainder has to be a plain unit — letters, %, +, ×. Anything else
  // means the number isn't the whole story and the string must stay literal:
  // "0→20K+" matched the leading "0" and left "→20K+" as a suffix, which
  // turned a range into a count-up to zero.
  const suffix = m[2];
  if (suffix && !/^[A-Za-z%+×]*$/.test(suffix)) return { value };
  return { count: Number(m[1]), suffix: suffix || undefined };
}

function buildMetrics(rows) {
  const out = [];
  const ids = new Set();
  rows.forEach((r, i) => {
    if (!r.value) return fail('metrics', i, 'missing "value"');
    if (!r.label) return fail('metrics', i, 'missing "label"');
    if (r.icon && !ICONS.has(r.icon)) {
      return fail('metrics', i, `icon "${r.icon}" is not a known icon. Valid: ${[...ICONS].join(', ')}`);
    }
    let id = slugify(r.short || r.label);
    while (ids.has(id)) id += '-2';
    ids.add(id);
    out.push({
      id,
      ...splitFigure(r.value),
      label: r.label,
      short: r.short || undefined,
      sub: r.sub || '',
      icon: r.icon || undefined,
      hero: truthy(r.hero),
    });
  });
  if (out.length === 0) fail('metrics', null, 'no usable rows — the stat bar would be empty');
  return out;
}

function buildCaseStudies(rows) {
  const out = [];
  const slugs = new Set();
  rows.forEach((r, i) => {
    if (!r.name) return fail('case_studies', i, 'missing "name"');
    const slug = r.slug ? slugify(r.slug) : slugify(r.name);
    if (!slug) return fail('case_studies', i, `cannot derive a URL slug from "${r.name}"`);
    if (slugs.has(slug)) return fail('case_studies', i, `duplicate slug "${slug}" — each case study needs its own URL`);
    slugs.add(slug);
    if (r.spark && !SPARKS.has(r.spark)) {
      return fail('case_studies', i, `spark "${r.spark}" must be one of: ${[...SPARKS].join(', ')}`);
    }

    const metrics = [1, 2, 3]
      .map((n) => ({ value: r[`metric${n}_value`], label: r[`metric${n}_label`] }))
      .filter((m) => m.value && m.label);

    const sections = [
      ['What we did', r.what_we_did],
      ['The numbers', r.the_numbers],
      ['The result', r.the_result],
    ]
      .filter(([, body]) => body)
      .map(([heading, body]) => ({ heading, body }));

    out.push({
      slug,
      name: r.name,
      industry: r.industry || '',
      location: r.location || '',
      year: r.year || '',
      services: (r.services || '').split(',').map((s) => s.trim()).filter(Boolean),
      excerpt: r.excerpt || '',
      outcome: r.outcome || r.excerpt || '',
      metric: metrics[0]?.value || '',
      metricLabel: metrics[0]?.label || '',
      metrics,
      spark: r.spark || 'rise',
      intro: r.intro || '',
      sections,
      image: '',
      featured: r.featured ? truthy(r.featured) : true,
    });
  });
  if (out.length === 0) fail('case_studies', null, 'no usable rows — /work would be empty');
  return out;
}

// -------------------------------------------------------------------- main

const TABS = [
  { tab: 'clients',      file: 'clients.json',       build: buildClients },
  { tab: 'metrics',      file: 'metrics.json',       build: buildMetrics },
  { tab: 'case_studies', file: 'case-studies.json',  build: buildCaseStudies },
];

let changed = 0;
mkdirSync(OUT_DIR, { recursive: true });

// Everything is fetched and validated BEFORE anything is written, so a failure
// on the third tab cannot leave the first two half-updated.
const staged = [];
for (const { tab, file, build } of TABS) {
  let rows;
  try {
    rows = await fetchTab(tab);
  } catch (err) {
    // A raw stack trace here is useless to whoever gets the failure email.
    console.error('\nCould not read the sheet, so nothing was written.');
    console.error('The site keeps serving the last good content.\n');
    console.error('  • ' + err.message);
    process.exit(1);
  }
  const data = build(rows);
  if (problems.length) continue; // collect every problem, report once below
  staged.push({ file, json: JSON.stringify(data, null, 2) + '\n' });
}

if (problems.length) {
  console.error('\nThe sheet has problems, so nothing was written.');
  console.error('The site keeps serving the last good content until these are fixed:\n');
  problems.forEach((p) => console.error('  • ' + p));
  process.exit(1);
}

// Validation passed for every tab — now it is safe to write.
for (const { file, json } of staged) {
  const path = join(OUT_DIR, file);
  const prev = existsSync(path) ? readFileSync(path, 'utf8') : '';
  if (json === prev) {
    console.log(`  = ${file} unchanged`);
    continue;
  }
  changed++;
  if (CHECK_ONLY) console.log(`  ~ ${file} WOULD change`);
  else { writeFileSync(path, json); console.log(`  + ${file} updated`); }
}

console.log(changed ? `\nDone — ${changed} file(s) changed.` : '\nDone — already up to date.');
