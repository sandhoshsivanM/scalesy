# Editing the site content

**One Google Sheet runs the website.** Twelve tabs — one per part of the page.
Edit a value, click **Publish**, and the site updates in about two minutes.
No code, no GitHub.

Set-up is a single import: `docs/sheet-template/scalesy-content.xlsx` contains
every tab, already named and filled with what is on the site today.

---

## How it works

```
Google Sheet  →  Publish button  →  GitHub Action  →  live site
                                          │
                      reads the sheet, checks every row,
                      writes src/data/generated/*.json,
                      commits, rebuilds, deploys
```

Two things worth knowing:

- **The website build never reads the sheet.** It reads JSON files committed to
  the repo. So if Google is down, or the sheet gets un-shared, or someone
  deletes a column — the live site keeps serving the last good content. It
  cannot go blank.
- **A bad row is rejected, not published.** The sync checks every row first. If
  anything is wrong it stops without writing, the site stays as it was, and
  GitHub emails you exactly which row and what's wrong.

---

## One-time setup

### 1. Create the sheet — one import

`docs/sheet-template/scalesy-content.xlsx` is the whole spreadsheet: **12 tabs,
already named, already filled with everything currently on the live site.**

1. Go to [sheets.new](https://sheets.new)
2. **File → Import → Upload**, choose `scalesy-content.xlsx`
3. Import location: **Replace spreadsheet**
4. Rename the file to something like *Scalesy — Website Content*

That's it. Every tab arrives named correctly, so nothing has to be typed or
renamed. Because it holds the current content, your first publish changes
nothing — a safe way to prove the pipeline before editing anything real.

> The individual `.csv` files in the same folder are the same data, one file per
> tab, for anyone who would rather import them separately.

To regenerate the workbook after the site's content has moved on:

```bash
node scripts/export-sheet-template.mjs
```

### 2. Share it

**Share → General access → Anyone with the link → Viewer.**

That's all the access the site needs — it only ever reads. No API key, no
Google login for the website.

### 3. Tell the repo where it is

Copy the sheet ID from its URL:

```
https://docs.google.com/spreadsheets/d/  1AbC...XyZ  /edit
                                         ^^^^^^^^^^^ this part
```

In GitHub: **Settings → Secrets and variables → Actions → Variables →
New repository variable**

- Name: `SCALESY_SHEET_ID`
- Value: the id you copied

### 4. Add the Publish button

In the sheet: **Extensions → Apps Script**, paste the script from
[Appendix: the Publish button](#appendix-the-publish-button), and follow the
notes there. Reload the sheet and a **Scalesy → Publish to website** menu
appears.

If you'd rather skip this step, you can publish from
**GitHub → Actions → "Sync content from Google Sheet" → Run workflow** instead.
Same result, two more clicks.

---

## The tabs

Twelve tabs, one per part of the site. Two shapes:

- **List tabs** — one row per item. Add a row to add a thing.
- **Settings tabs** (`hero`, `cta`, `contact`) — a fixed list of `key` / `value`
  rows. Edit the **value** column; leave `key` alone. The third column just
  explains what each one is.

| Tab | What it controls |
|---|---|
| `hero` | The first screen: headline lines, sub-copy, both button labels, the trust line |
| `sections` | The eyebrow, heading and lead sentence above each band of the homepage |
| `clients` | The row of brand names under the hero |
| `metrics` | The bar of figures, and the four tiles in the hero dashboard |
| `services` | The service cards **and** each service's own page |
| `why_points` | "More Than An Agency" — the heading and its tick-list |
| `framework` | The 5-step growth system |
| `case_studies` | The client stories: homepage cards **and** each story's own page |
| `testimonials` | Client quotes. Empty = the section hides itself |
| `faq` | Questions and answers |
| `cta` | The closing "Ready To Scale Your Business?" card |
| `contact` | Phone, email, Instagram, location, and the standard brand lines |

Column-by-column detail for each tab is in the visual guide — it shows a
spreadsheet row beside the part of the page it becomes.

### Things worth knowing

**`sections` — don't rename the `section` column.** Those values (`services`,
`why`, `framework`, `case_studies`, `testimonials`, `faq`) are how each row
finds its place on the page. Change the heading, not the key.

**`framework` has no step-number column.** Steps are numbered by row order, so
inserting a step renumbers the rest automatically.

**`services` and `case_studies` build web addresses.** Both have a `slug`
column; leave it blank and the address is made from the title or name. Once a
page is live and being linked to, **do not change its slug** — the old address
stops working. Adding a row to `services` creates a new page at
`/services/<slug>` automatically, and it appears in the footer, the homepage
grid and the sitemap without any other change.

**A service page works with the page columns blank.** It falls back to the card
description, so a new service can ship as a card first and gain its page copy
later.

**`contact` has no separate "phone link" column.** The tappable link is built
from `phone` by stripping everything that isn't a digit — one number to keep
correct instead of two.

**`hero` — the last filled headline line is the gold one.** Clear `headline_3`
and the accent moves up to line 2 rather than pointing at nothing.

**`metrics` — `value` decides whether it animates.** A plain number with a unit
(`40K+`, `10X`, `3.4X`) counts up on scroll. Anything else (`0→20K+`, `Paused`)
is shown as typed.

**Empty tabs are allowed for `testimonials` and `faq` only.** Both sections
handle it — testimonials hides entirely, FAQ collapses and the closing CTA goes
full width. Every other tab needs at least one row.

## Publishing

1. Edit the sheet
2. **Scalesy → Publish to website**
3. Wait ~2 minutes, then reload the site

To check on it: **GitHub → Actions**. A green tick means published. A red cross
means a row was rejected — open the run and the error names the tab and row
number.

---

## What is *not* in the sheet

Almost everything is now editable. These few are still in code:

| Content | File |
|---|---|
| Navigation menu items | `src/data/nav.ts` |
| Collaborative brands block (on `/work`) | `src/data/work.ts` |
| The founder story and "Why work with us now" | `src/sections/Founder.tsx`, `WhyNow.tsx` — kept for reference, not on the homepage |

**Testimonials need permission before they go up.** The tab is empty and the
section stays hidden. Publishing a quote someone did not give — or attaching a
real name to words they did not say — is actionable under India's
misleading-advertising rules and the ASCI code. Get it in writing first.

## Running it locally

```bash
SCALESY_SHEET_ID=<id> node scripts/sync-content.mjs           # write the JSON
SCALESY_SHEET_ID=<id> node scripts/sync-content.mjs --check   # validate only
```

---

## Appendix: the Publish button

**Extensions → Apps Script**, paste this, then:

1. Create a GitHub token with `repo` scope
   (github.com → Settings → Developer settings → Personal access tokens →
   Fine-grained → repo `scalesy` → Contents: read/write)
2. In Apps Script: **Project Settings → Script Properties → Add**,
   name `GITHUB_TOKEN`, value the token

Keeping the token in Script Properties rather than in the code means it isn't
visible to anyone you share the sheet with.

```javascript
const OWNER = 'sandhoshsivanM';
const REPO  = 'scalesy';

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Scalesy')
    .addItem('Publish to website', 'publishToWebsite')
    .addToUi();
}

function publishToWebsite() {
  const ui = SpreadsheetApp.getUi();
  const token = PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN');
  if (!token) {
    ui.alert('Setup needed', 'No GITHUB_TOKEN in Script Properties.', ui.ButtonSet.OK);
    return;
  }

  const res = UrlFetchApp.fetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/dispatches`,
    {
      method: 'post',
      contentType: 'application/json',
      headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' },
      payload: JSON.stringify({ event_type: 'sync-content' }),
      muteHttpExceptions: true,
    }
  );

  // GitHub returns 204 No Content on success.
  if (res.getResponseCode() === 204) {
    ui.alert('Publishing', 'The website is rebuilding. Give it about 2 minutes, then reload.', ui.ButtonSet.OK);
  } else {
    ui.alert('Could not publish', res.getResponseCode() + ': ' + res.getContentText(), ui.ButtonSet.OK);
  }
}
```
