import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { domains } from '@/config/site';
import { PageHero, Section } from '@/components/ui/page-shell';
import { makeMetadata } from '@/lib/page';

export const generateMetadata = makeMetadata('vision', 'vision');

export default async function VisionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('vision');
  const m = await getTranslations('manifesto');
  const items = t.raw('domains') as { title: string; short: string; questions: string[] }[];
  const chapters = m.raw('chapters') as { title: string }[];
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  return (
    <>
      <PageHero title={t('title')} lead={t('lead')} />
      <Section>
        <p role="note" className="prose-edit mb-12 border-s-2 border-accent ps-4 text-ink-2">{t('notice')}</p>
        <div className="space-y-6">
          {items.map((item, i) => (
            <article key={domains[i].slug} id={domains[i].slug} className="card scroll-mt-24 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <p className="eyebrow">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="mt-2 !text-2xl sm:!text-3xl">{item.title}</h2>
                <p className="mt-3 text-ink-2">{item.short}</p>
              </div>
              <div>
                <h3 className="eyebrow !font-sans !text-[0.8125rem] !font-semibold">{t('questionsLabel')}</h3>
                <ul className="mt-3 list-disc space-y-2 ps-5">
                  {item.questions.map((q) => <li key={q}>{q}</li>)}
                </ul>
                <p className="mt-5 text-sm text-ink-2">
                  <span className="font-semibold">{t('relatedLabel')}: </span>
                  {domains[i].chapters.map((c, k) => (
                    <span key={c}>
                      {k > 0 && ', '}
                      <Link href={`/manifesto#chapter-${c + 1}`} className="link-inline">{roman[c]}. {chapters[c].title}</Link>
                    </span>
                  ))}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
