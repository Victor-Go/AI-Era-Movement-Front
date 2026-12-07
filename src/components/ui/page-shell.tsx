import type { ReactNode } from 'react';
import { HeroArt } from '@/components/ui/hero-art';

export function PageHero({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <div className="hero-bg on-hero relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 right-[4%] hidden w-72 opacity-40 lg:block" aria-hidden="true">
        <HeroArt />
      </div>
      <div className="container-site relative py-14 md:py-20">
        {eyebrow && <p className="eyebrow mb-4" style={{ color: 'var(--hero-accent)' }}>{eyebrow}</p>}
        <h1 className="max-w-4xl">{title}</h1>
        {lead && <p className="prose-edit mt-6 text-lg opacity-85 sm:text-xl">{lead}</p>}
      </div>
    </div>
  );
}

export function Section({ children, id, className = '' }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={`section-pad ${className}`}>
      <div className="container-site">{children}</div>
    </section>
  );
}
