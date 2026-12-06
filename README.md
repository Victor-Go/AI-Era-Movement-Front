# AI Era Movement — official website (V1)

Static-first Next.js site, ten locales, light/dark/system themes. No server, database or Vercel-specific services.

**Stack:** Next.js 16 (App Router, `output: 'export'`), TypeScript, Tailwind CSS 4, next-intl 4.

## Commands

```sh
npm install
npm run dev                  # development
npm run typecheck
npm run check:translations   # all 10 locales vs English
npm run build                # static export to ./out
npm run check:content        # post-build: 70 pages, lang, canonical, hreflang, OG
npm run test:e2e             # Playwright against ./out (first run: npx playwright install chromium)
npm run verify               # typecheck + translations + build + content check
```

## Configuration (`src/config/site.ts`)

| Env var | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for canonical/hreflang/sitemap/OG | `https://example.org` (**set before launch**) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Target of all `mailto:` links | `contact@aieramovement.com` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` makes robots and meta `noindex` (use for previews) | indexing on |

## Structure

- `messages/<locale>.json` — all UI and page copy. `en.json` is the source of truth and types the others.
- `content/translation-status.json` — per-locale status (original / machine-draft / human-reviewed / approved). Internal tracking only; nothing is shown to visitors. Change a status only after a real human review.
- `content/glossary.json` — canonical term renderings.
- `src/config/site.ts` — domains, declaration metadata, environment config.
- `src/app/[locale]/…` — pages. Every page calls `setRequestLocale` so it renders statically.
- `src/app/(redirect)` — `/` picks a language client-side (static hosting cannot negotiate).

Routes: `/{locale}/`, `about`, `vision`, `principles`, `manifesto`, `join`, `privacy` for all ten locales. Contact is `/{locale}/join/#contact`.

## Content integrity

The declaration is Draft 0.1, labelled open for discussion in every locale. The site invents no members, partners, endorsements or registration status. There are no forms; participation is by `mailto:`.

## Adding a locale or variant (e.g. pt-BR)

Add the code to `locales` and `localeNames` in `src/i18n/routing.ts`, create `messages/<code>.json`, add its entry to `content/translation-status.json`, add its OG locale in `src/lib/metadata.ts`, then run `npm run check:translations`.

## Deploy to Vercel

1. Import the repository. Framework preset: Next.js (static export is detected from `next.config.ts`).
2. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL` for Production. Set `NEXT_PUBLIC_ALLOW_INDEXING=false` for Preview.
3. Build command `npm run build`, output directory `out`.
4. Add the domain; Vercel provisions HTTPS.
5. Verify: `/en/manifesto/` opens directly and on refresh, `/` redirects, `/sitemap.xml` and `/robots.txt` use the real domain.

## Future AWS migration

The output is plain files in `out/`, so migration needs no frontend change.

1. Private S3 bucket holding `out/`; CloudFront distribution with Origin Access Control.
2. Because `trailingSlash: true`, URLs map to `index.html` files. Add a CloudFront Function that appends `index.html` to URIs ending in `/`.
3. Route 53 alias to CloudFront; ACM certificate in `us-east-1`.
4. A CloudFront response-headers policy replaces any headers set on Vercel.
5. Future dynamic features (ECS/App Runner, RDS PostgreSQL, S3 media) sit behind separate origins or paths and do not affect the static site.

All environment-specific values live in `src/config/site.ts` and `NEXT_PUBLIC_*` variables.

## Fonts

Inter and Libre Baskerville are self-hosted by `next/font` at build time. Chinese, Japanese and Korean fall back to system fonts (see `globals.css`), which keeps those pages light but means rendering differs per device. To bundle Noto CJK subsets, add them in `src/app/[locale]/layout.tsx` and update `LICENSES.md`.

## Known limits of V1

- Translations are machine drafts (tracked in translation-status.json, not shown on the site); terminology and typography need native-speaker review.
- No photography yet; the hero is original SVG artwork.
- Open Graph image is not generated yet (metadata is present, image pending).
- No custom 404 page for non-existent locales (the host's default is served).
- Accessibility was verified by structure and keyboard tests, not a full WCAG audit or Lighthouse run.
