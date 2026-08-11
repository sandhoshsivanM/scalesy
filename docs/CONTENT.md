# Editing the site content

Clients, metrics and case studies live in **one Google Sheet**. Add a row, click
**Publish**, and the site updates in about two minutes. No code, no GitHub.

Everything else on the site (headings, service descriptions, FAQ answers) is
still in the codebase — see [What is *not* in the sheet](#what-is-not-in-the-sheet).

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

### 1. Create the sheet

**Don't type it out — import it.** `docs/sheet-template/` holds three CSV files
already filled with everything currently on the live site, using the exact
column names the sync expects.

1. Create a new Google Sheet
2. **File → Import → Upload**, choose `clients.csv`,
   Import location: **Insert new sheet**
3. Repeat for `metrics.csv` and `case_studies.csv`
4. Rename each new tab to exactly `clients`, `metrics`, `case_studies`
   (Google names them after the file, so `case_studies.csv` → `case_studies`
   is usually already right)
5. Delete the empty `Sheet1` Google created

That gives you a sheet holding your real content, so the first publish changes
nothing — a safe way to prove the pipeline works before editing anything.

To regenerate the templates later (after content has drifted):

```bash
node scripts/export-sheet-template.mjs
```

If you'd rather start from scratch: three tabs named exactly
`clients` · `metrics` · `case_studies`, with the column headers in the tables
below (lower case). Extra columns are ignored, so you can keep your own notes
alongside.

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

### `clients`

The scrolling row of brand names under the hero.

| name | note |
|---|---|
| Young Men Tailors | Brands scaled across fashion, food & education |
| The Dressing Trunk | |
| Soil Sweets & Snacks | |

- **name** — required. The brand as it should appear.
- **note** — the heading above the row. Only the first non-empty cell is used;
  leave the rest blank.

To add a client: type the name in the next empty row. To remove one: delete the
row. To reorder: drag the row.

### `metrics`

The stat bar, and the four KPI tiles in the hero dashboard.

| value | label | sub | icon | hero |
|---|---|---|---|---|
| 40K+ | Personal audience built organically | Founder's own Instagram, from scratch | founder | yes |
| 5+ | Brands scaled | Across fashion, food & education | team | yes |
| 0→20K+ | Followers grown for a client | From a standing start | organic | |

- **value** — required. What the reader sees: `40K+`, `10X`, `0→20K+`, `2X`.
  If it starts with digits it counts up on scroll automatically.
- **label** — required. The line under the number.
- **sub** — the small grey line under that. Optional.
- **icon** — optional. One of:
  `target` `search` `social` `content` `organic` `paid` `automation` `page`
  `analytics` `audit` `strategy` `creative` `launch` `scale` `founder` `team`
  `focus` `early`
- **hero** — put `yes` on the four you want in the hero dashboard. The stat bar
  shows all of them regardless.

> **These are public claims about the business.** Only put a number here that
> Scalesy can evidence if a prospect asks.

### `case_studies`

The "Real Results. Real Impact." cards, and each `/work/<slug>` page.

Required: **name**. Everything else is optional but the cards look thin without
`industry`, `excerpt` and at least one metric.

| column | what it is |
|---|---|
| `name` | Client name — the card heading |
| `slug` | URL, e.g. `young-men-tailors`. Leave blank and it's made from the name |
| `industry` | The gold chip, e.g. `Fashion & Apparel` |
| `location` | Shown top-right, e.g. `Chennai` |
| `year` | Shown on the detail page |
| `services` | Comma-separated, e.g. `SEO, Performance Marketing` |
| `excerpt` | One or two sentences on the card |
| `outcome` | One line for the `/work` index. Falls back to `excerpt` |
| `metric1_value` / `metric1_label` | First tile, e.g. `10X` / `Walk-in customers` |
| `metric2_value` / `metric2_label` | Second tile (optional) |
| `metric3_value` / `metric3_label` | Third tile (optional) |
| `spark` | Chart shape: `rise`, `step` or `plateau` |
| `intro` | Opening paragraph on the detail page |
| `what_we_did` | Detail page section |
| `the_numbers` | Detail page section |
| `the_result` | Detail page section |
| `featured` | `yes` to show on the homepage. Blank counts as yes |

The chart on each card is an **illustration of shape only** — `rise`, `step` or
`plateau`. It is not plotted from your numbers, and it carries no axis figures,
which is why it can't misrepresent anything. The real numbers are the tiles.

---

## Publishing

1. Edit the sheet
2. **Scalesy → Publish to website**
3. Wait ~2 minutes, then reload the site

To check on it: **GitHub → Actions**. A green tick means published. A red cross
means a row was rejected — open the run and the error names the tab and row
number.

---

## What is *not* in the sheet

These are still edited in code. Ask a developer, or edit on github.com:

| Content | File |
|---|---|
| Services (the six cards) | `src/data/services.ts` |
| FAQ questions and answers | `src/data/faq.ts` |
| Testimonials | `src/data/testimonials.ts` |
| "Why Scalesy" checklist | `src/data/partner.ts` |
| 5-step growth system | `src/data/framework.ts` |
| Phone, email, Instagram, location | `src/data/contact.ts` |
| Collaborative brands block | `src/data/work.ts` |

They're left out on purpose: they change rarely, and several are longer prose
that reads badly in a spreadsheet cell. Any of them can be moved to the sheet
later using the same machinery — one more tab and one more transformer in
`scripts/sync-content.mjs`.

**Testimonials are empty on purpose.** The section hides itself until real
quotes exist. Publishing invented endorsements attributed to named people is
actionable under India's misleading-advertising rules and the ASCI code — get
written permission before adding anyone.

---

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
