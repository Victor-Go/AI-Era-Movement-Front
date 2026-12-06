import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { locales } from '@/i18n/routing';
import { pageUrl } from '@/lib/metadata';

export const dynamic = 'force-static';

export const sitePaths = ['', 'about', 'vision', 'principles', 'manifesto', 'join', 'privacy'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePaths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}${pageUrl(locale, path)}`,
      lastModified: new Date('2026-12-06'),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${siteConfig.url}${pageUrl(l, path)}`])),
      },
    })),
  );
}
