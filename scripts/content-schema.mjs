// SCALESY — the single description of what lives in the content spreadsheet.
//
// Everything reads from here: the sync (sheet → JSON), the exporter (JSON →
// spreadsheet template), and the docs. One definition means a column can never
// be added to the template but forgotten by the importer.
//
// Two tab shapes:
//   'rows'  — a repeating list. Add a row to add an item.
//   'pairs' — a key/value settings tab. Fixed keys, edit the value column.

/** Icon names the site actually ships. A typo renders nothing. */
export const ICONS = [
  'target', 'search', 'social', 'content', 'organic', 'paid',
  'automation', 'page', 'analytics',
  'audit', 'strategy', 'creative', 'launch', 'scale',
  'founder', 'team', 'focus', 'early',
  'instagram', 'mail', 'phone', 'pin',
];

export const SPARKS = ['rise', 'step', 'plateau'];

/**
 * Section keys used by the `sections` tab. Each becomes the eyebrow / title /
 * lead above one band of the homepage.
 */
export const SECTION_KEYS = ['services', 'why', 'framework', 'case_studies', 'testimonials', 'faq'];

export const TABS = [
  {
    tab: 'hero',
    file: 'hero.json',
    shape: 'pairs',
    title: 'Hero — the first screen',
    keys: [
      ['headline_1',    'First line of the big headline'],
      ['headline_2',    'Second line'],
      ['headline_3',    'Third line — shown in gold'],
      ['subcopy',       'The paragraph under the headline'],
      ['cta_primary',   'Gold button label'],
      ['cta_secondary', 'Outlined button label'],
      ['trust_label',   'Small line above the client circles'],
      ['trust_note',    'Text beside the client circles'],
    ],
  },
  {
    tab: 'sections',
    file: 'sections.json',
    shape: 'rows',
    title: 'Section headings',
    note: 'One row per band of the homepage. Do not rename the `section` column values — they are how each row finds its place on the page.',
    columns: [
      ['section',      'Which band. Leave exactly as is.', true],
      ['eyebrow',      'Small gold label above the heading'],
      ['title',        'The heading'],
      ['title_accent', 'Optional second line, shown in gold'],
      ['lead',         'Optional sentence under the heading'],
    ],
  },
  {
    tab: 'clients',
    file: 'clients.json',
    shape: 'rows',
    title: 'Client names',
    columns: [
      ['name', 'Brand name as it should read', true],
      ['note', 'Heading above the row. Only the first row is used.'],
    ],
  },
  {
    tab: 'metrics',
    file: 'metrics.json',
    shape: 'rows',
    title: 'The numbers',
    columns: [
      ['value', 'The figure itself — 40K+, 10X, 3.4X, 0→20K+', true],
      ['label', 'Line under the number', true],
      ['short', 'Short version for the hero dashboard (under ~12 characters)'],
      ['sub',   'Small grey line of context'],
      ['icon',  `One of: ${ICONS.join(', ')}`],
      ['hero',  'Type yes to show it in the hero dashboard'],
    ],
  },
  {
    tab: 'services',
    file: 'services.json',
    shape: 'rows',
    title: 'Services',
    note: 'Each row is a card on the homepage AND a page of its own at /services/<web address>. The first three columns fill the card. The rest fill the page — leave them blank and the page still works from the card description, it is just thin.',
    columns: [
      ['title',   'Card heading', true],
      ['summary', 'Card description', true],
      ['icon',    `One of: ${ICONS.join(', ')}`],
      ['slug',             'Web address. Blank = made from the title. Do not change once live.'],
      ['seo_title',        'Google result title. Blank = "<title> — Scalesy".'],
      ['seo_description',  'The grey line under the Google result. Blank = the card description.'],
      ['intro',            'Opening paragraph on the service page'],
      ['what_it_is',       'Service page section'],
      ['how_it_works',     'Service page section'],
      ['what_you_get',     'Service page section'],
    ],
  },
  {
    tab: 'why_points',
    file: 'why.json',
    shape: 'rows',
    title: 'Why Scalesy — the checklist',
    columns: [
      ['point',           'One tick-list item', true],
      ['headline',        'Main heading. Only the first row is used.'],
      ['headline_accent', 'Second heading line in gold. First row only.'],
    ],
  },
  {
    tab: 'framework',
    file: 'framework.json',
    shape: 'rows',
    title: 'The 5-step growth system',
    columns: [
      ['title', 'Step name, e.g. Audit', true],
      ['body',  'What happens at this step', true],
      ['icon',  `One of: ${ICONS.join(', ')}`],
    ],
  },
  {
    tab: 'case_studies',
    file: 'case-studies.json',
    shape: 'rows',
    title: 'Client stories',
    columns: [
      ['name',          'Client name — the card heading', true],
      ['slug',          'Web address. Blank = made from the name. Do not change once live.'],
      ['industry',      'The small gold tag'],
      ['location',      'Shown top-right of the card'],
      ['year',          'Shown on the story page'],
      ['services',      'Comma separated, e.g. SEO, Performance Marketing'],
      ['excerpt',       'One or two sentences on the card'],
      ['outcome',       'One line for the case-study index'],
      ['metric1_value', 'First number tile'],
      ['metric1_label', 'Label for the first tile'],
      ['metric2_value', 'Second number tile'],
      ['metric2_label', 'Label for the second tile'],
      ['metric3_value', 'Third number tile'],
      ['metric3_label', 'Label for the third tile'],
      ['spark',         `Chart shape: ${SPARKS.join(', ')}`],
      ['intro',         'Opening paragraph on the story page'],
      ['what_we_did',   'Story page section'],
      ['the_numbers',   'Story page section'],
      ['the_result',    'Story page section'],
      ['featured',      'Type yes to show on the homepage. Blank counts as yes.'],
    ],
  },
  {
    tab: 'testimonials',
    file: 'testimonials.json',
    shape: 'rows',
    title: 'Client quotes',
    note: 'Leave this tab empty and the section hides itself. Get written permission before publishing anyone’s name and words.',
    columns: [
      ['quote',   'What they said', true],
      ['name',    'Who said it', true],
      ['role',    'Their job title'],
      ['company', 'Their company'],
    ],
  },
  {
    tab: 'faq',
    file: 'faq.json',
    shape: 'rows',
    title: 'Questions and answers',
    note: 'These are promises to prospective clients. Read them back before publishing.',
    columns: [
      ['question', 'The question', true],
      ['answer',   'The answer. Can be several sentences.', true],
    ],
  },
  {
    tab: 'cta',
    file: 'cta.json',
    shape: 'pairs',
    title: 'Closing call to action',
    keys: [
      ['title',  'The big heading in the dark box'],
      ['body',   'The line under it'],
      ['button', 'Button label'],
      ['note',   'Small line beside the client circles'],
    ],
  },
  {
    tab: 'contact',
    file: 'contact.json',
    shape: 'pairs',
    title: 'Contact details',
    note: 'Used across the footer, the contact page and the site’s search-engine listing.',
    keys: [
      ['email',            'Public email address'],
      ['phone',            'Phone number as it should read, e.g. +91 73582 97401'],
      ['instagram',        'Full Instagram URL'],
      ['instagram_handle', 'e.g. @scalesy.in'],
      ['location',         'e.g. Chennai, India'],
      ['tagline',          'Short brand line'],
      ['descriptor',       'One-line description of the business'],
      ['scarcity',         'The availability line used near the booking buttons'],
    ],
  },
];

export const tabByName = Object.fromEntries(TABS.map((t) => [t.tab, t]));
