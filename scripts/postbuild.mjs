// Post-build HTML fixups for every prerendered page:
//  1) Hoist <meta charset="utf-8"> to be the first child of <head>. react-helmet
//     injects its tags at the top of <head>, which otherwise pushes the charset
//     past the 1024-byte limit Lighthouse checks.
//  2) Emit dist/404.html (GitHub Pages SPA fallback) from the home shell.
//  3) Emit dist/sitemap.xml and dist/robots.txt from the prerendered pages.
import { readdirSync, readFileSync, writeFileSync, statSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';

// Same origin the app uses for canonical/OG tags. Defined once so the sitemap,
// robots.txt and every <link rel="canonical"> can never disagree.
const { origin: ORIGIN } = JSON.parse(readFileSync('site.config.json', 'utf8'));

function htmlFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...htmlFiles(full));
    else if (entry.endsWith('.html')) out.push(full);
  }
  return out;
}

const CHARSET = '<meta charset="utf-8">';
for (const file of htmlFiles(DIST)) {
  let html = readFileSync(file, 'utf8');
  // Drop any existing charset meta (helmet-injected or template), then reinsert
  // it as the very first thing inside <head>.
  html = html.replace(/<meta[^>]+charset=[^>]*>/gi, '');
  html = html.replace(/<head>/i, `<head>${CHARSET}`);
  writeFileSync(file, html);
}

// SPA fallback for deep links on GitHub Pages.
copyFileSync(join(DIST, 'index.html'), join(DIST, '404.html'));

// Sitemap derived from the prerendered pages. BASE mirrors the deploy path.
const BASE = (process.env.PUBLIC_BASE || '/').replace(/\/$/, '');
// Pages that ship <meta name="robots" content="noindex">. Listing a noindex
// page in the sitemap asks Search Console to index what the page refuses, which
// it reports as an error.
const NOINDEX = ['/thank-you'];

const urls = htmlFiles(DIST)
  .filter((f) => !f.endsWith('404.html'))
  .map((f) => f.slice(DIST.length).replace(/index\.html$/, '').replace(/\.html$/, ''))
  .filter((p) => !NOINDEX.includes(p.replace(/\/$/, '')))
  .map((p) => `${ORIGIN}${BASE}${p === '/' ? '/' : p}`);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .map((u) => `  <url><loc>${u}</loc></url>`)
  .join('\n')}\n</urlset>\n`;
writeFileSync(join(DIST, 'sitemap.xml'), sitemap);

// robots.txt is generated rather than copied from public/, so its Sitemap line
// follows the origin and deploy base instead of being a fourth place to edit.
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}${BASE}/sitemap.xml\n`;
writeFileSync(join(DIST, 'robots.txt'), robots);

console.log(
  `[postbuild] charset hoisted; 404.html, sitemap.xml + robots.txt written for ${urls.length} pages at ${ORIGIN}${BASE}/`,
);
