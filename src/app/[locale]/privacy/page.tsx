import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero, Section } from '@/components/ui/page-shell';
import { makeMetadata } from '@/lib/page';

export const generateMetadata = makeMetadata('privacy', 'privacy');

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('privacy');
  const items = t.raw('items') as string[];
  return (
    <>
      <PageHero title={t('title')} lead={t('intro')} />
      <Section>
        <ul className="prose-edit list-disc space-y-4 ps-5 text-lg">
          {items.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </Section>
    </>
  );
}
