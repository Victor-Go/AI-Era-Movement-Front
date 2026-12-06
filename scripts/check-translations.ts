/**
 * Verifies every locale against the English source:
 *  - identical key structure (arrays included, same length)
 *  - no empty strings, except intentionally empty arrays
 *  - no accidental English fallback (non-English string identical to English)
 *  - translation status metadata exists for each locale
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const locales = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'fr', 'de', 'ru', 'it', 'es', 'pt'];
// Strings that are legitimately identical across languages (brand names, etc.).
const allowIdentical = new Set(['meta.siteName']);
// Genuine cognates that are correctly identical to English in a given locale.
const allowIdenticalIn: Record<string, string[]> = {
  fr: ['footer.contact', 'principlesPage.items.title', 'manifesto.kinds.invitation', 'join.contactTitle'],
  de: ['common.system'],
  it: ['nav.manifesto', 'footer.privacy', 'privacy.title'],
  pt: ['nav.manifesto'],
};

type Json = string | Json[] | { [k: string]: Json };
const load = (l: string): Json => JSON.parse(readFileSync(join(root, 'messages', `${l}.json`), 'utf8'));

function flatten(v: Json, prefix = '', out: Record<string, string> = {}) {
  if (typeof v === 'string') out[prefix] = v;
  else if (Array.isArray(v)) {
    out[`${prefix}.#length`] = String(v.length);
    v.forEach((x, i) => flatten(x, `${prefix}[${i}]`, out));
  } else for (const [k, x] of Object.entries(v)) flatten(x, prefix ? `${prefix}.${k}` : k, out);
  return out;
}

const en = flatten(load('en'));
const status = JSON.parse(readFileSync(join(root, 'content/translation-status.json'), 'utf8'));
const errors: string[] = [];

for (const l of locales) {
  if (!status.locales[l]) errors.push(`[${l}] missing entry in content/translation-status.json`);
  if (l === 'en') continue;
  const t = flatten(load(l));
  for (const k of Object.keys(en)) if (!(k in t)) errors.push(`[${l}] missing key: ${k}`);
  for (const k of Object.keys(t)) if (!(k in en)) errors.push(`[${l}] extra key: ${k}`);
  for (const [k, v] of Object.entries(t)) {
    if (k.endsWith('#length')) { if (en[k] !== undefined && en[k] !== v) errors.push(`[${l}] array length differs at ${k}: ${v} vs en ${en[k]}`); continue; }
    if (v.trim() === '') errors.push(`[${l}] empty value: ${k}`);
    const base = k.replace(/\[\d+\]/g, '');
    if (en[k] === v && !allowIdentical.has(base) && !(allowIdenticalIn[l] ?? []).includes(base) && /[A-Za-z]{4,}/.test(v)) errors.push(`[${l}] identical to English (fallback?): ${k}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} translation problem(s).`);
  process.exit(1);
}
console.log(`Translations OK: ${locales.length} locales, ${Object.keys(en).length} keys each.`);
