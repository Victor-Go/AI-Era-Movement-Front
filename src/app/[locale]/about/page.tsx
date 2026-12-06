import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero, Section } from '@/components/ui/page-shell';
import { makeMetadata } from '@/lib/page';

export const generateMetadata = makeMetadata('about', 'about');

const blocks = ['what', 'why', 'mission', 'approach', 'limits'] as const;

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  return (
    <>
      <PageHero title={t('title')} lead={t('lead')} />
      <Section>
        <div className="prose-edit space-y-12">
          {blocks.map((b) => (
            <div key={b}>
              <h2 className="!text-2xl sm:!text-3xl">{t(`${b}.title`)}</h2>
              <p className="mt-4 text-lg">{t(`${b}.body`)}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
