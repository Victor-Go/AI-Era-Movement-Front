import type { ReactNode } from 'react';

export function PageHero({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <div className="border-b border-line">
      <div className="container-site section-pad">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="max-w-4xl">{title}</h1>
        {lead && <p className="prose-edit mt-6 text-lg text-ink-2 sm:text-xl">{lead}</p>}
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
