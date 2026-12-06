# Third-party license inventory

Checked against the npm registry on 2026-12-06. All are free for commercial use.

## Runtime dependencies (ship in the site)

| Package | Version | License |
|---|---|---|
| next | 16.5.x | MIT |
| react / react-dom | 19.3.x | MIT |
| next-intl | 4.16.x | MIT |

## Build and test tooling (not shipped)

| Package | License |
|---|---|
| tailwindcss, @tailwindcss/postcss | MIT |
| typescript | Apache-2.0 |
| tsx | MIT |
| @playwright/test | Apache-2.0 |
| serve | MIT |
| @types/* | MIT |

Transitive dependencies are not individually audited here. Run `npx license-checker --summary` before each release.

## Fonts

| Font | Source | License |
|---|---|---|
| Inter | `next/font/google`, self-hosted at build time | SIL OFL 1.1 |
| Libre Baskerville | `next/font/google`, self-hosted at build time | SIL OFL 1.1 |
| CJK text | System fonts only (PingFang, Hiragino, Yu, Microsoft YaHei, Malgun Gothic, or installed Noto CJK) | Not bundled |

Noto Sans/Serif SC, JP and KR (SIL OFL 1.1) are named in the fallback stack. They are not bundled in V1 because the files are several MB each. See README "Fonts".

## Images

No third-party imagery is used. The hero artwork is an original inline SVG (`src/components/ui/hero-art.tsx`).
Any photography added later must have its license recorded here.
