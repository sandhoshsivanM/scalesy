// SCALESY — Services. EDITED IN THE GOOGLE SHEET (`services` tab).
// See docs/CONTENT.md. src/data/generated/services.json is written by
// scripts/sync-content.mjs and committed, so the build never touches the network.
import type { Service } from './types';
import raw from './generated/services.json';

// JSON widens every string, so `icon` arrives as `string`. The cast is safe
// because the sync rejects any icon that isn't in the shipped set before the
// file is ever written — see checkIcon() in scripts/sync-content.mjs.
export const services = raw as Service[];
export type { Service };
