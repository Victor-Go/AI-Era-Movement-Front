'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { LanguageSelector } from './language-selector';
import { ThemeSelector } from '../theme/theme-selector';
import { navItems } from './nav-items';

export function MobileNav() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented) { setOpen(false); btn.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t('common.closeMenu') : t('common.menu')}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-line"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 overflow-y-auto bg-bg border-t border-line">
          <nav aria-label={t('common.mainNav')} className="container-site py-6">
            <ul className="flex flex-col">
              {navItems.map((i) => (
                <li key={i.key} className="border-b border-line">
                  <Link href={i.href} className="flex min-h-12 items-center font-serif text-xl" onClick={() => setOpen(false)}>
                    {t(`nav.${i.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col items-start gap-4">
              <LanguageSelector id="lang-mobile" />
              <ThemeSelector id="theme-mobile" />
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
