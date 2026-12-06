'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { localeNames, locales, type Locale } from '@/i18n/routing';
import { Select } from '../ui/select';

export function LanguageSelector({ id }: { id: string }) {
  const t = useTranslations('common');
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Select
      id={id}
      label={t('language')}
      value={locale}
      options={locales.map((l) => ({ value: l, label: localeNames[l], lang: l }))}
      onChange={(l) => router.replace(pathname, { locale: l })}
    />
  );
}
