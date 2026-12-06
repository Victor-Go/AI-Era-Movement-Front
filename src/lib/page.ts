import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildMetadata } from './metadata';
import { isLocale } from '@/i18n/routing';

type Ns = 'about' | 'vision' | 'principlesPage' | 'manifesto' | 'join' | 'privacy';

export function makeMetadata(ns: Ns, path: string) {
  return async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const t = await getTranslations({ locale, namespace: ns });
    const m = await getTranslations({ locale, namespace: 'meta' });
    return buildMetadata({ locale, path, title: t('title'), description: t('description'), siteName: m('siteName') });
  };
}
