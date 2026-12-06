import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { siteConfig } from '@/config/site';
import { PageHero, Section } from '@/components/ui/page-shell';
import { makeMetadata } from '@/lib/page';

export const generateMetadata = makeMetadata('manifesto', 'manifesto');

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export default async function ManifestoPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('manifesto');
  const chapters = t.raw('chapters') as { title: string; paragraphs: string[]; questions: string[] }[];
  const kinds = siteConfig.declaration.chapterKinds;

  return (
    <>
      <PageHero eyebrow={`${t('version')} · ${t('status')}`} title={t('title')} lead={t('subtitle')} />
      <Section>
        <div className="prose-edit">
          <p role="note" className="card text-ink-2">{t('disclaimer')}</p>
          <p className="mt-6 text-sm text-ink-2">{t('howToRead')}</p>

          <div className="mt-14 space-y-14">
            {chapters.map((c, i) => (
              <section key={c.title} id={`chapter-${i + 1}`} className="scroll-mt-24" aria-labelledby={`chapter-${i + 1}-title`}>
                <p className="eyebrow">
                  {roman[i]} · {t(`kinds.${kinds[i]}`)}
                </p>
                <h2 id={`chapter-${i + 1}-title`} className="mt-2 !text-2xl sm:!text-3xl">{c.title}</h2>
                <div className="mt-5 space-y-5 font-serif text-lg leading-relaxed">
                  {c.paragraphs.map((x) => <p key={x}>{x}</p>)}
                  {c.questions.length > 0 && (
                    <ul className="space-y-3 border-s-2 border-accent ps-5">
                      {c.questions.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-16 font-serif text-2xl font-bold">{t('closing')}</p>

          <section className="mt-16 border-t border-line pt-8" aria-labelledby="revisions">
            <h2 id="revisions" className="!text-xl">{t('revisionsTitle')}</h2>
            <dl className="mt-4">
              <div className="flex flex-wrap gap-x-4">
                <dt className="font-semibold">{t('version')}</dt>
                <dd className="text-ink-2">2026-12-06 — {t('revisionDraft01')}</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm text-ink-2">{t('revisionNote')}</p>
          </section>
          <Link href="/join" className="btn btn-primary mt-10">{t('joinCta')}</Link>
        </div>
      </Section>
    </>
  );
}
