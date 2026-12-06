import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { LanguageSelector } from '../navigation/language-selector';
import { ThemeSelector } from '../theme/theme-selector';
import { navItems } from '../navigation/nav-items';

export async function Footer() {
  const t = await getTranslations();
  const links = [
    ...navItems.map((i) => ({ href: i.href as string, label: t(`nav.${i.key}`) })),
    { href: '/join#contact', label: t('footer.contact') },
    { href: '/privacy', label: t('footer.privacy') },
  ];
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-site py-12">
        <p className="font-serif text-lg font-bold tracking-[0.12em]">AI ERA MOVEMENT</p>
        <nav aria-label={t('common.footerNav')} className="mt-6">
          <ul className="flex flex-wrap gap-x-2 gap-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center pe-4 text-[0.9375rem] text-ink-2 hover:text-ink hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm text-ink-2">{t('footer.statement')}</p>
          <div className="flex flex-wrap items-center gap-3">
            <LanguageSelector id="lang-footer" />
            <ThemeSelector id="theme-footer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
