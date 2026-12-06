import { getTranslations, setRequestLocale } from 'next-intl/server';
import { siteConfig } from '@/config/site';
import { PageHero, Section } from '@/components/ui/page-shell';
import { makeMetadata } from '@/lib/page';

export const generateMetadata = makeMetadata('join', 'join');

export default async function JoinPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('join');
  const ways = t.raw('ways') as string[];
  return (
    <>
      <PageHero title={t('title')} lead={t('lead')} />
      <Section>
        <div className="prose-edit">
          <h2 className="!text-2xl sm:!text-3xl">{t('waysTitle')}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {ways.map((w) => <li key={w} className="card !p-5">{w}</li>)}
          </ul>
          <p role="note" className="mt-6 border-s-2 border-accent ps-4 text-ink-2">{t('statusNote')}</p>

          <div id="contact" className="mt-16 scroll-mt-24">
            <h2 className="!text-2xl sm:!text-3xl">{t('contactTitle')}</h2>
            <p className="mt-4 text-lg">{t('contactBody')}</p>
            <a href={`mailto:${siteConfig.contactEmail}`} className="btn btn-primary mt-6">{t('contactCta')}</a>
            <p className="mt-3 text-sm text-ink-2">{siteConfig.contactEmail}</p>
          </div>
        </div>
      </Section>
    </>
  );
}
