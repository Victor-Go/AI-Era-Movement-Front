'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

type Pref = 'light' | 'dark' | 'system';
const KEY = 'aem-theme';

function apply(pref: Pref) {
  const dark = pref === 'dark' || (pref === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
}

export function ThemeSelector() {
  const t = useTranslations('common');
  const [pref, setPref] = useState<Pref | null>(null);

  useEffect(() => {
    let stored: string | null = null;
    try { stored = localStorage.getItem(KEY); } catch {}
    setPref(stored === 'light' || stored === 'dark' ? stored : 'system');
  }, []);

  useEffect(() => {
    if (pref !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const on = () => apply('system');
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [pref]);

  function choose(next: Pref) {
    setPref(next);
    try {
      if (next === 'system') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, next);
    } catch {}
    apply(next);
  }

  const options: { value: Pref; label: string }[] = [
    { value: 'light', label: t('light') },
    { value: 'dark', label: t('dark') },
    { value: 'system', label: t('system') },
  ];

  return (
    <div role="radiogroup" aria-label={t('theme')} className="inline-flex border border-line rounded-sm bg-surface">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={pref === o.value}
          onClick={() => choose(o.value)}
          className={`min-h-11 min-w-11 px-3 text-sm font-medium transition-colors ${
            pref === o.value ? 'bg-primary text-on-primary' : 'text-ink hover:bg-surface-2'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
