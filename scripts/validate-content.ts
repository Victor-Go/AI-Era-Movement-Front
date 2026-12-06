/** Post-build checks on the static export in ./out. Run after `next build`. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const out = join(process.cwd(), 'out');
const locales = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'fr', 'de', 'ru', 'it', 'es', 'pt'];
const pages = ['', 'about', 'vision', 'principles', 'manifesto', 'join', 'privacy'];
const errors: string[] = [];

for (const l of locales) {
  for (const p of pages) {
    const file = join(out, l, p, 'index.html');
    if (!existsSync(file)) { errors.push(`missing ${l}/${p}`); continue; }
    const html = readFileSync(file, 'utf8');
    if (!html.includes(`<html lang="${l}"`)) errors.push(`${l}/${p}: wrong html lang`);
    if (!new RegExp(`rel="canonical" href="[^"]*/${l}/${p ? p + '/' : ''}"`).test(html)) errors.push(`${l}/${p}: canonical not self-referencing`);
    for (const alt of locales) if (!html.includes(`hrefLang="${alt}"`) && !html.includes(`hreflang="${alt}"`)) errors.push(`${l}/${p}: missing hreflang ${alt}`);
    if (!/hreflang="x-default"/i.test(html)) errors.push(`${l}/${p}: missing hreflang x-default`);
    if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${l}/${p}: missing title`);
    if (!/name="description"/.test(html)) errors.push(`${l}/${p}: missing description`);
    if (!/property="og:title"/.test(html)) errors.push(`${l}/${p}: missing og:title`);
  }
}
for (const f of ['sitemap.xml', 'robots.txt', 'index.html']) if (!existsSync(join(out, f))) errors.push(`missing ${f}`);

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Export OK: ${locales.length * pages.length} pages checked.`);
