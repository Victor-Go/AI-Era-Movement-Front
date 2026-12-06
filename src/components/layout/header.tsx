import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { LanguageSelector } from '../navigation/language-selector';
import { ThemeSelector } from '../theme/theme-selector';
import { MobileNav } from '../navigation/mobile-nav';
import { navItems } from '../navigation/nav-items';

export async function Header() {
  const t = await getTranslations();
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg" style={{ ['--header-h' as string]: '4.25rem' }}>
      <div className="container-site header-bar flex h-[4.25rem] items-center justify-between gap-4" style={{ maxWidth: '90rem' }}>
        <Link href="/" className="flex min-h-11 items-center shrink-0 font-serif text-base font-bold tracking-[0.12em] sm:text-lg">
          AI ERA MOVEMENT
        </Link>
        <nav aria-label={t('common.mainNav')} className="hidden xl:block">
          <ul className="flex items-center">
            {navItems.map((i) => (
              <li key={i.key}>
                <Link href={i.href} className="inline-flex min-h-11 items-center px-2.5 text-[0.9375rem] font-medium hover:text-accent">
                  {t(`nav.${i.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSelector id="lang-desktop" />
          <ThemeSelector id="theme-desktop" />
        </div>
        <MobileNav />
      </div>
    </header>
  );
}
