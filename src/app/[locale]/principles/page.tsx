import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero, Section } from '@/components/ui/page-shell';
import { makeMetadata } from '@/lib/page';

export const generateMetadata = makeMetadata('principlesPage', 'principles');

export default async function PrinciplesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('principlesPage');
  const items = t.raw('items') as { title: string; body: string }[];
  return (
    <>
      <PageHero title={t('title')} lead={t('lead')} />
      <Section>
        <ol className="divide-y divide-line border-y border-line">
          {items.map((x, i) => (
            <li key={x.title} className="grid gap-3 py-8 md:grid-cols-[4rem_1fr_1.5fr] md:gap-8">
              <span className="eyebrow">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="!text-2xl sm:!text-3xl">{x.title}</h2>
              <p className="text-lg text-ink-2">{x.body}</p>
            </li>
          ))}
        </ol>
        <aside className="card prose-edit mt-12">
          <h2 className="!text-xl">{t('noteTitle')}</h2>
          <p className="mt-3 text-ink-2">{t('note')}</p>
        </aside>
      </Section>
    </>
  );
}
