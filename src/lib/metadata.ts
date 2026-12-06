import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { locales, type Locale } from '@/i18n/routing';

const ogLocale: Record<Locale, string> = {
  en: 'en_US', 'zh-CN': 'zh_CN', 'zh-TW': 'zh_TW', ja: 'ja_JP', ko: 'ko_KR', fr: 'fr_FR',
  de: 'de_DE', ru: 'ru_RU', it: 'it_IT', es: 'es_ES', pt: 'pt_PT',
};

/** path: '' for home, otherwise e.g. 'about'. */
export function pageUrl(locale: Locale, path: string) {
  return `/${locale}/${path ? `${path}/` : ''}`;
}

export function buildMetadata(opts: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  siteName: string;
}): Metadata {
  const { locale, path, title, description, siteName } = opts;
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = pageUrl(l, path);
  languages['x-default'] = pageUrl('en', path);
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    alternates: { canonical: pageUrl(locale, path), languages },
    robots: siteConfig.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: 'website',
      siteName,
      title,
      description,
      url: pageUrl(locale, path),
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
