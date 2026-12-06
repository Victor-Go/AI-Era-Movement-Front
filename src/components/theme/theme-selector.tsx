'use client';

import { useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { Select } from '../ui/select';

type Pref = 'light' | 'dark' | 'system';
const KEY = 'aem-theme';
const listeners = new Set<() => void>();

function read(): Pref {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
}

function apply(pref: Pref) {
  const dark = pref === 'dark' || (pref === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystem = () => { if (read() === 'system') apply('system'); };
  mq.addEventListener('change', onSystem);
  window.addEventListener('storage', cb);
  return () => {
    listeners.delete(cb);
    mq.removeEventListener('change', onSystem);
    window.removeEventListener('storage', cb);
  };
}

function Icon({ pref }: { pref: Pref }) {
  const common = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  if (pref === 'light') return <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
  if (pref === 'dark') return <svg {...common}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>;
  return <svg {...common}><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8 20h8M12 16v4" /></svg>;
}

export function ThemeSelector({ id = 'theme' }: { id?: string }) {
  const t = useTranslations('common');
  const pref = useSyncExternalStore(subscribe, read, () => 'system' as Pref);

  function choose(next: Pref) {
    try {
      if (next === 'system') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, next);
    } catch {}
    apply(next);
    listeners.forEach((l) => l());
  }

  return (
    <Select<Pref>
      id={id}
      label={t('theme')}
      value={pref}
      onChange={choose}
      options={(['light', 'dark', 'system'] as const).map((v) => ({ value: v, label: t(v), icon: <Icon pref={v} /> }))}
    />
  );
}
