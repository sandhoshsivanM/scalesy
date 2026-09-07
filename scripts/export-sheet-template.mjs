// SCALESY — build the content spreadsheet from the site's current content.
//
// Produces ONE .xlsx holding every tab, already named and filled, so the sheet
// is created with a single File → Import instead of twelve. Also writes the
// individual CSVs for anyone who prefers them.
//
// The .xlsx is assembled by hand: an xlsx file is a zip of XML parts, and
// writing them directly avoids adding a dependency to a repo whose only other
// build inputs are Vite and TypeScript. Strings are inlined (t="inlineStr")
// rather than pooled in sharedStrings.xml, which costs a little size and
// removes a whole class of index-mismatch bug.
//
// Usage:  node scripts/export-sheet-template.mjs

import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { TABS, SECTION_KEYS } from './content-schema.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const IN = join(ROOT, 'src/data/generated');
const OUT = join(ROOT, 'docs/sheet-template');
const read = (f) => JSON.parse(readFileSync(join(IN, f), 'utf8'));

// ------------------------------------------------------ JSON → table rows

/** Each entry returns { headers, rows } — rows are arrays of plain strings. */
const tables = {
  hero() {
    const h = read('hero.json');
    const v = {
      headline_1: h.headline[0] ?? '', headline_2: h.headline[1] ?? '', headline_3: h.headline[2] ?? '',
      subcopy: h.subcopy, cta_primary: h.ctaPrimary, cta_secondary: h.ctaSecondary,
      trust_label: h.trustLabel, trust_note: h.trustNote,
    };
    return pairsTable('hero', v);
  },

  sections() {
    const s = read('sections.json');
    return {
      headers: ['section', 'eyebrow', 'title', 'title_accent', 'lead'],
      rows: SECTION_KEYS.map((k) => [k, s[k]?.eyebrow ?? '', s[k]?.title ?? '', s[k]?.titleAccent ?? '', s[k]?.lead ?? '']),
    };
  },

  clients() {
    const c = read('clients.json');
    // `note` is the section heading; only the first row's value is read back.
    return {
      headers: ['name', 'note'],
      rows: c.names.map((name, i) => [name, i === 0 ? c.note : '']),
    };
  },

  metrics() {
    return {
      headers: ['value', 'label', 'short', 'sub', 'icon', 'hero'],
      rows: read('metrics.json').map((f) => [
        f.value ?? `${f.count ?? ''}${f.suffix ?? ''}`,
        f.label, f.short ?? '', f.sub ?? '', f.icon ?? '', f.hero ? 'yes' : '',
      ]),
    };
  },

  services() {
    const section = (s, h) => s.sections?.find((x) => x.heading === h)?.body ?? '';
    return {
      headers: [
        'title', 'summary', 'icon', 'slug', 'seo_title', 'seo_description', 'intro',
        'what_it_is', 'how_it_works', 'what_you_get',
      ],
      rows: read('services.json').map((s) => [
        s.title, s.summary, s.icon ?? '', s.slug ?? '',
        s.seoTitle ?? '', s.seoDescription ?? '', s.intro ?? '',
        section(s, 'What it is'), section(s, 'How it works'), section(s, 'What you get'),
      ]),
    };
  },

  why_points() {
    const w = read('why.json');
    return {
      headers: ['point', 'headline', 'headline_accent'],
      rows: w.points.map((p, i) => [p, i === 0 ? w.headline : '', i === 0 ? w.headlineAccent : '']),
    };
  },

  framework() {
    // `n` is deliberately not a column — the sync numbers steps from row order.
    return {
      headers: ['title', 'body', 'icon'],
      rows: read('framework.json').map((s) => [s.title, s.body, s.icon ?? '']),
    };
  },

  case_studies() {
    const section = (p, h) => p.sections?.find((s) => s.heading === h)?.body ?? '';
    return {
      headers: [
        'name', 'slug', 'industry', 'location', 'year', 'services', 'excerpt', 'outcome',
        'metric1_value', 'metric1_label', 'metric2_value', 'metric2_label',
        'metric3_value', 'metric3_label', 'spark', 'intro',
        'what_we_did', 'the_numbers', 'the_result', 'featured',
      ],
      rows: read('case-studies.json').map((p) => [
        p.name, p.slug, p.industry, p.location, p.year, (p.services ?? []).join(', '),
        p.excerpt, p.outcome,
        p.metrics?.[0]?.value ?? '', p.metrics?.[0]?.label ?? '',
        p.metrics?.[1]?.value ?? '', p.metrics?.[1]?.label ?? '',
        p.metrics?.[2]?.value ?? '', p.metrics?.[2]?.label ?? '',
        p.spark ?? '', p.intro ?? '',
        section(p, 'What we did'), section(p, 'The numbers'), section(p, 'The result'),
        p.featured ? 'yes' : '',
      ]),
    };
  },

  testimonials() {
    return {
      headers: ['quote', 'name', 'role', 'company'],
      rows: read('testimonials.json').map((t) => [t.quote, t.name, t.role ?? '', t.company ?? '']),
    };
  },

  faq() {
    return {
      headers: ['question', 'answer'],
      rows: read('faq.json').map((f) => [f.q, f.a]),
    };
  },

  cta() {
    return pairsTable('cta', read('cta.json'));
  },

  contact() {
    const c = read('contact.json');
    // phoneHref is derived by the sync, so it is not an editable column.
    return pairsTable('contact', {
      email: c.email, phone: c.phone, instagram: c.instagram,
      instagram_handle: c.instagramHandle, location: c.location,
      tagline: c.tagline, descriptor: c.descriptor, scarcity: c.scarcity,
    });
  },
};

/** Build a key/value tab in the order the schema declares, with descriptions. */
function pairsTable(tabName, values) {
  const spec = TABS.find((t) => t.tab === tabName);
  return {
    headers: ['key', 'value', 'what it is'],
    rows: spec.keys.map(([k, desc]) => [k, values[k] ?? '', desc]),
  };
}

// ------------------------------------------------------------------- CSV

const csvCell = (v) => {
  const s = v == null ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const toCsv = ({ headers, rows }) =>
  [headers.map(csvCell).join(','), ...rows.map((r) => r.map(csvCell).join(','))].join('\n') + '\n';

// ------------------------------------------------------------------ XLSX

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    // Control characters are illegal in XML 1.0 and Excel refuses the file.
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '');

/** 0-based column index → A, B, … Z, AA, AB … */
function colName(i) {
  let s = '';
  for (let n = i + 1; n > 0; ) {
    const r = (n - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function sheetXml({ headers, rows }) {
  const all = [headers, ...rows];
  const body = all.map((cells, r) => {
    const tds = cells.map((v, c) =>
      v === '' || v == null
        ? ''
        : `<c r="${colName(c)}${r + 1}" t="inlineStr" ${r === 0 ? 's="1"' : ''}><is><t xml:space="preserve">${esc(v)}</t></is></c>`
    ).join('');
    return `<row r="${r + 1}">${tds}</row>`;
  }).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${body}</sheetData></worksheet>`;
}

function buildXlsx(sheets, outPath) {
  const tmp = join(OUT, '.xlsx-build');
  rmSync(tmp, { recursive: true, force: true });
  mkdirSync(join(tmp, '_rels'), { recursive: true });
  mkdirSync(join(tmp, 'xl/_rels'), { recursive: true });
  mkdirSync(join(tmp, 'xl/worksheets'), { recursive: true });

  const W = (p, c) => writeFileSync(join(tmp, p), c);

  W('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('\n')}
</Types>`);

  W('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`);

  W('xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets>${sheets.map((s, i) => `<sheet name="${esc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets>
</workbook>`);

  W('xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('\n')}
<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`);

  // Two cell formats: 0 = default, 1 = bold (used for the header row).
  W('xl/styles.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>
<fills count="1"><fill><patternFill patternType="none"/></fill></fills>
<borders count="1"><border/></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs>
</styleSheet>`);

  sheets.forEach((s, i) => W(`xl/worksheets/sheet${i + 1}.xml`, sheetXml(s)));

  // Shelling out to `zip` rather than hand-rolling the archive: the container
  // format has enough sharp edges (CRC32, central directory offsets) that a
  // subtly invalid file would fail only when Google tried to open it.
  rmSync(outPath, { force: true });
  execFileSync('zip', ['-r', '-q', '-X', outPath, '.'], { cwd: tmp });
  rmSync(tmp, { recursive: true, force: true });
}

// ------------------------------------------------------------------- main

mkdirSync(OUT, { recursive: true });

const sheets = TABS.map(({ tab }) => ({ name: tab, ...tables[tab]() }));

for (const s of sheets) writeFileSync(join(OUT, `${s.name}.csv`), toCsv(s));
buildXlsx(sheets, join(OUT, 'scalesy-content.xlsx'));

console.log(`Wrote docs/sheet-template/scalesy-content.xlsx (${sheets.length} tabs)`);
console.log('  ' + sheets.map((s) => `${s.name} (${s.rows.length})`).join(', '));
console.log('Also wrote one .csv per tab for anyone who prefers them.');
