// SCALESY — pull the content spreadsheet into committed JSON.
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
// sync job goes red with a row-numbered error.
//
// Nothing is written until EVERY tab validates, so a failure on the last tab
// cannot leave the earlier ones half-applied.
//
// SHEET ACCESS
// No API key, no service account. The sheet needs "Anyone with the link can
// view", and the gviz endpoint returns any tab as CSV by NAME.
//
// Usage:  SCALESY_SHEET_ID=<id> node scripts/sync-content.mjs
//         add --check to validate without writing

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TABS, ICONS, SPARKS, SECTION_KEYS } from './content-schema.mjs';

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

const ICON_SET = new Set(ICONS);
const SPARK_SET = new Set(SPARKS);

// ---------------------------------------------------------------- CSV parse

/**
 * Minimal RFC-4180 parser. Written out rather than pulled in as a dependency:
 * it is ~30 lines, and this runs in CI where every extra install can fail.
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
        if (text[i + 1] === '"') { field += '"'; i++; }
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

/** CSV → array of objects keyed by the header row. Blank lines dropped. */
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
  if (!res.ok) {
    throw new Error(`Tab "${tab}": HTTP ${res.status}. Is the sheet shared as "Anyone with the link can view", and is there a tab named exactly "${tab}"?`);
  }
  const text = await res.text();
  if (text.trimStart().startsWith('<')) {
    throw new Error(`Tab "${tab}" returned a web page instead of data — the sheet is not link-viewable.`);
  }
  return toRecords(text);
}

// ------------------------------------------------------------- problem log

const problems = [];
// `row` is the zero-based data index; +2 gives the sheet's own row number
// (1 header row, 1-based). Pass null for a whole-tab problem.
const fail = (tab, row, msg) =>
  problems.push(row === null ? `${tab}: ${msg}` : `${tab} row ${row + 2}: ${msg}`);

const checkIcon = (tab, i, icon) => {
  if (icon && !ICON_SET.has(icon)) {
    fail(tab, i, `icon "${icon}" is not one of: ${ICONS.join(', ')}`);
    return false;
  }
  return true;
};

/** key/value tab → object. Unknown keys ignored, missing ones simply absent. */
function pairs(rows) {
  const out = {};
  rows.forEach((r) => { if (r.key) out[r.key] = r.value ?? ''; });
  return out;
}

/**
 * "40K+" → { count: 40, suffix: 'K+' } so the count-up animation still runs.
 * The suffix has to be a plain unit; anything else keeps the string literal.
 * "0→20K+" matched the leading "0" and kept "→20K+" as a unit, which turned a
 * range into a count-up to zero.
 */
function splitFigure(value) {
  const m = /^(\d+(?:\.\d+)?)(.*)$/.exec(value);
  if (!m) return { value };
  const suffix = m[2];
  if (suffix && !/^[A-Za-z%+×]*$/.test(suffix)) return { value };
  return { count: Number(m[1]), suffix: suffix || undefined };
}

// ------------------------------------------------------------ transformers

const build = {
  hero(rows) {
    const p = pairs(rows);
    const headline = [p.headline_1, p.headline_2, p.headline_3].filter(Boolean);
    if (headline.length === 0) fail('hero', null, 'headline_1 is empty — the page would open with no heading');
    return {
      headline,
      // Which line turns gold: always the last authored one, so deleting
      // headline_3 moves the accent up rather than pointing at a line that no
      // longer exists.
      accentFrom: Math.max(headline.length - 1, 0),
      subcopy: p.subcopy ?? '',
      ctaPrimary: p.cta_primary || 'Book Free Strategy Call',
      ctaSecondary: p.cta_secondary || 'View Case Studies',
      trustLabel: p.trust_label ?? '',
      trustNote: p.trust_note ?? '',
    };
  },

  sections(rows) {
    const out = {};
    rows.forEach((r, i) => {
      if (!r.section) return fail('sections', i, 'missing "section"');
      if (!SECTION_KEYS.includes(r.section)) {
        return fail('sections', i, `"${r.section}" is not a band on the page. Use one of: ${SECTION_KEYS.join(', ')}`);
      }
      out[r.section] = {
        eyebrow: r.eyebrow ?? '',
        title: r.title ?? '',
        titleAccent: r.title_accent ?? '',
        lead: r.lead ?? '',
      };
    });
    for (const k of SECTION_KEYS) {
      if (!out[k]) fail('sections', null, `no row for "${k}" — that band would lose its heading`);
    }
    return out;
  },

  clients(rows) {
    const names = [];
    rows.forEach((r, i) => {
      if (!r.name) return fail('clients', i, 'missing "name"');
      if (names.includes(r.name)) return fail('clients', i, `duplicate name "${r.name}"`);
      names.push(r.name);
    });
    if (!names.length) fail('clients', null, 'no usable rows');
    return { note: rows.find((r) => r.note)?.note || '', names };
  },

  metrics(rows) {
    const out = [];
    const ids = new Set();
    rows.forEach((r, i) => {
      if (!r.value) return fail('metrics', i, 'missing "value"');
      if (!r.label) return fail('metrics', i, 'missing "label"');
      if (!checkIcon('metrics', i, r.icon)) return;
      let id = slugify(r.short || r.label);
      while (ids.has(id)) id += '-2';
      ids.add(id);
      out.push({
        id, ...splitFigure(r.value),
        label: r.label,
        short: r.short || undefined,
        sub: r.sub || '',
        icon: r.icon || undefined,
        hero: truthy(r.hero),
      });
    });
    if (!out.length) fail('metrics', null, 'no usable rows — the bar of figures would be empty');
    return out;
  },

  services(rows) {
    const out = [];
    const slugs = new Set();
    rows.forEach((r, i) => {
      if (!r.title) return fail('services', i, 'missing "title"');
      if (!r.summary) return fail('services', i, 'missing "summary"');
      if (!checkIcon('services', i, r.icon)) return;
      // Same slug contract as case_studies: derived from the title unless the
      // sheet overrides it, and unique — a collision would silently make one
      // service page unreachable.
      const slug = r.slug ? slugify(r.slug) : slugify(r.title);
      if (!slug) return fail('services', i, `cannot make a web address from "${r.title}"`);
      if (slugs.has(slug)) return fail('services', i, `duplicate web address "${slug}" — each service needs its own`);
      slugs.add(slug);

      const sections = [
        ['What it is', r.what_it_is],
        ['How it works', r.how_it_works],
        ['What you get', r.what_you_get],
      ].filter(([, b]) => b).map(([heading, body]) => ({ heading, body }));

      out.push({
        slug,
        title: r.title,
        summary: r.summary,
        icon: r.icon || 'target',
        seoTitle: r.seo_title || '',
        seoDescription: r.seo_description || '',
        intro: r.intro || '',
        sections,
      });
    });
    if (!out.length) fail('services', null, 'no usable rows — the services grid would be empty');
    return out;
  },

  why_points(rows) {
    const points = [];
    rows.forEach((r, i) => {
      if (!r.point) return fail('why_points', i, 'missing "point"');
      points.push(r.point);
    });
    if (!points.length) fail('why_points', null, 'no usable rows — the checklist would be empty');
    return {
      headline: rows.find((r) => r.headline)?.headline || '',
      headlineAccent: rows.find((r) => r.headline_accent)?.headline_accent || '',
      points,
    };
  },

  framework(rows) {
    const out = [];
    rows.forEach((r, i) => {
      if (!r.title) return fail('framework', i, 'missing "title"');
      if (!r.body) return fail('framework', i, 'missing "body"');
      if (!checkIcon('framework', i, r.icon)) return;
      // Step numbers come from row order, so inserting a step renumbers the
      // rest automatically instead of leaving a duplicate "03".
      out.push({
        n: String(out.length + 1).padStart(2, '0'),
        title: r.title, body: r.body, icon: r.icon || 'strategy',
      });
    });
    if (!out.length) fail('framework', null, 'no usable rows — the growth system would be empty');
    return out;
  },

  case_studies(rows) {
    const out = [];
    const slugs = new Set();
    rows.forEach((r, i) => {
      if (!r.name) return fail('case_studies', i, 'missing "name"');
      const slug = r.slug ? slugify(r.slug) : slugify(r.name);
      if (!slug) return fail('case_studies', i, `cannot make a web address from "${r.name}"`);
      if (slugs.has(slug)) return fail('case_studies', i, `duplicate web address "${slug}" — each story needs its own`);
      slugs.add(slug);
      if (r.spark && !SPARK_SET.has(r.spark)) {
        return fail('case_studies', i, `spark "${r.spark}" must be one of: ${SPARKS.join(', ')}`);
      }
      // A value with no label (or the reverse) is dropped rather than
      // rendering a tile with a dangling half.
      const metrics = [1, 2, 3]
        .map((n) => ({ value: r[`metric${n}_value`], label: r[`metric${n}_label`] }))
        .filter((m) => m.value && m.label);

      const sections = [
        ['What we did', r.what_we_did],
        ['The numbers', r.the_numbers],
        ['The result', r.the_result],
      ].filter(([, b]) => b).map(([heading, body]) => ({ heading, body }));

      out.push({
        slug, name: r.name,
        industry: r.industry || '', location: r.location || '', year: r.year || '',
        services: (r.services || '').split(',').map((s) => s.trim()).filter(Boolean),
        excerpt: r.excerpt || '',
        outcome: r.outcome || r.excerpt || '',
        metric: metrics[0]?.value || '', metricLabel: metrics[0]?.label || '',
        metrics, spark: r.spark || 'rise',
        intro: r.intro || '', sections, image: '',
        featured: r.featured ? truthy(r.featured) : true,
      });
    });
    if (!out.length) fail('case_studies', null, 'no usable rows — the case studies page would be empty');
    return out;
  },

  // Deliberately allowed to be empty: the section hides itself, which is the
  // correct state until real, permitted quotes exist.
  testimonials(rows) {
    const out = [];
    rows.forEach((r, i) => {
      if (!r.quote) return fail('testimonials', i, 'missing "quote"');
      if (!r.name) return fail('testimonials', i, 'missing "name" — an unattributed quote cannot be published');
      out.push({ quote: r.quote, name: r.name, role: r.role || '', company: r.company || '' });
    });
    return out;
  },

  // Also allowed to be empty — the FAQ column collapses and the CTA goes full width.
  faq(rows) {
    const out = [];
    rows.forEach((r, i) => {
      if (!r.question) return fail('faq', i, 'missing "question"');
      if (!r.answer) return fail('faq', i, `"${r.question}" has no answer`);
      out.push({ q: r.question, a: r.answer });
    });
    return out;
  },

  cta(rows) {
    const p = pairs(rows);
    return {
      title: p.title || 'Ready To Scale Your Business?',
      body: p.body ?? '',
      button: p.button || 'Book a Free Strategy Call',
      note: p.note ?? '',
    };
  },

  contact(rows) {
    const p = pairs(rows);
    if (!p.email) fail('contact', null, 'email is empty — the site would have no contact address');
    return {
      email: p.email ?? '',
      phone: p.phone ?? '',
      // Derived, not typed: a tel: link needs digits only, and asking an editor
      // to keep two versions of one number in step invites drift.
      phoneHref: (p.phone ?? '').replace(/[^\d+]/g, ''),
      instagram: p.instagram ?? '',
      instagramHandle: p.instagram_handle ?? '',
      location: p.location ?? '',
      tagline: p.tagline ?? '',
      descriptor: p.descriptor ?? '',
      scarcity: p.scarcity ?? '',
    };
  },
};

// -------------------------------------------------------------------- main

mkdirSync(OUT_DIR, { recursive: true });
const staged = [];

for (const { tab, file } of TABS) {
  let rows;
  try {
    rows = await fetchTab(tab);
  } catch (err) {
    // A raw stack trace is useless to whoever gets the failure email.
    console.error('\nCould not read the sheet, so nothing was written.');
    console.error('The site keeps serving the last good content.\n');
    console.error('  • ' + err.message);
    process.exit(1);
  }
  const data = build[tab](rows);
  if (!problems.length) staged.push({ file, json: JSON.stringify(data, null, 2) + '\n' });
}

if (problems.length) {
  console.error('\nThe sheet has problems, so nothing was published.');
  console.error('The site keeps showing what it showed before. Fix these and publish again:\n');
  problems.forEach((p) => console.error('  • ' + p));
  process.exit(1);
}

let changed = 0;
for (const { file, json } of staged) {
  const path = join(OUT_DIR, file);
  const prev = existsSync(path) ? readFileSync(path, 'utf8') : '';
  if (json === prev) { console.log(`  = ${file} unchanged`); continue; }
  changed++;
  if (CHECK_ONLY) console.log(`  ~ ${file} WOULD change`);
  else { writeFileSync(path, json); console.log(`  + ${file} updated`); }
}

console.log(changed ? `\nDone — ${changed} file(s) changed.` : '\nDone — already up to date.');
