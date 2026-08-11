// SCALESY — Real client roster.
//
// EDITED IN THE GOOGLE SHEET, not here. See docs/CONTENT.md.
// `src/data/generated/clients.json` is written by scripts/sync-content.mjs and
// committed, so the build never touches the network — editing this file by hand
// works but will be overwritten on the next sync.
//
// A quiet typographic row: no logo files exist for these brands, and inventing
// logo marks would misrepresent them. Typographic wordmarks until real assets
// are supplied.
import data from './generated/clients.json';

export const clients: string[] = data.names;
export const clientsNote: string = data.note;
