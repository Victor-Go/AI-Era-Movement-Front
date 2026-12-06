import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { isLocale } from '@/i18n/routing';
import { buildMetadata } from '@/lib/metadata';
import { domains } from '@/config/site';
import { HeroArt } from '@/components/ui/hero-art';
import { Section } from '@/components/ui/page-shell';
import { siteConfig } from '@/config/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: 'meta' });
  return buildMetadata({ locale, path: '', title: t('homeTitle'), description: t('homeDescription'), siteName: t('siteName') });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const v = await getTranslations('vision');
  const p = await getTranslations('principlesPage');
  const d = await getTranslations('manifesto');
  const list = (key: string) => t.raw(key) as string[];
  const domainItems = v.raw('domains') as { title: string; short: string }[];
  const principleItems = p.raw('items') as { title: string }[];
  const email = siteConfig.contactEmail;

  return (
    <>
      {/* 2. HERO */}
      <section className="hero-bg on-hero overflow-hidden">
        <div className="container-site grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow mb-5" style={{ color: 'var(--hero-accent)' }}>{t('heroEyebrow')}</p>
            <h1 className="max-w-3xl">{t('heroTitle')}</h1>
            <p className="mt-5 font-serif text-xl sm:text-2xl" style={{ color: 'var(--hero-accent)' }}>{t('heroSub')}</p>
            <div className="mt-8 max-w-xl space-y-4 text-lg opacity-90">
              {list('heroBody').map((x) => <p key={x}>{x}</p>)}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/vision" className="btn btn-primary">{t('heroCta1')}</Link>
              <Link href="/manifesto" className="btn btn-outline">{t('heroCta2')}</Link>
            </div>
          </div>
          <div className="mx-auto hidden h-80 w-full max-w-sm lg:block lg:h-[28rem]" aria-hidden="true"><HeroArt /></div>
        </div>
      </section>

      {/* 3. TURNING POINT */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2>{t('turning.title')}</h2>
          </div>
          <div className="space-y-5 text-lg">
            {list('turning.body').map((x) => <p key={x}>{x}</p>)}
            <ul className="space-y-3 border-s-2 border-accent ps-5 font-serif text-xl">
              {list('turning.questions').map((x) => <li key={x}>{x}</li>)}
            </ul>
            <p className="font-semibold">{t('turning.closing')}</p>
          </div>
        </div>
      </Section>

      {/* 4. VISION */}
      <Section className="bg-surface border-y border-line">
        <h2 className="max-w-3xl">{t('vision.title')}</h2>
        <p className="mt-4 max-w-2xl text-ink-2">{t('vision.intro')}</p>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {domainItems.map((item, i) => (
            <li key={domains[i].slug} className="card flex flex-col bg-bg">
              <span className="eyebrow">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2">{item.title}</h3>
              <p className="mt-3 flex-1 text-ink-2">{item.short}</p>
              <Link href={`/vision#${domains[i].slug}`} className="link-inline mt-5 inline-flex min-h-11 items-center font-medium">
                {item.title}
                <span aria-hidden="true" className="ms-2 rtl:rotate-180">→</span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-10"><Link href="/vision" className="btn btn-outline">{t('vision.cta')}</Link></div>
      </Section>

      {/* 5. PRINCIPLES */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2>{t('principles.title')}</h2>
            <div className="mt-6 space-y-4 text-lg text-ink-2">
              {list('principles.body').map((x) => <p key={x}>{x}</p>)}
            </div>
            <Link href="/principles" className="btn btn-outline mt-8">{t('principles.cta')}</Link>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {principleItems.map((x, i) => (
              <li key={x.title} className="flex items-baseline gap-5 py-5 font-serif text-2xl">
                <span className="eyebrow w-8 shrink-0">{String(i + 1).padStart(2, '0')}</span>{x.title}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 6. FOUNDING DECLARATION */}
      <Section className="bg-surface border-y border-line">
        <div className="prose-edit">
          <p className="eyebrow">{t('declaration.label')}</p>
          <p className="mt-2 flex flex-wrap gap-x-4 text-sm font-semibold text-ink-2">
            <span>{d('version')}</span><span aria-hidden="true">·</span><span>{d('status')}</span>
          </p>
          <h2 className="mt-5">{t('declaration.title')}</h2>
          <blockquote className="mt-6 border-s-2 border-accent ps-5 font-serif text-xl">{t('declaration.preview')}</blockquote>
          <p className="mt-6 text-ink-2">{t('declaration.note')}</p>
          <Link href="/manifesto" className="btn btn-primary mt-8">{t('declaration.cta')}</Link>
        </div>
      </Section>

      {/* 7. OPEN MOVEMENT */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <h2>{t('open.title')}</h2>
          <div className="space-y-4 text-lg">
            {list('open.body').map((x) => <p key={x}>{x}</p>)}
            <Link href="/join" className="btn btn-outline mt-4">{t('open.cta')}</Link>
          </div>
        </div>
      </Section>

      {/* 8. JOIN */}
      <section className="hero-bg on-hero">
        <div className="container-site section-pad">
          <h2 className="max-w-3xl">{t('join.title')}</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-lg opacity-90">
            {list('join.body').map((x) => <p key={x}>{x}</p>)}
            <p className="text-base opacity-80">{t('join.note')}</p>
          </div>
          <a href={`mailto:${email}`} className="btn btn-primary mt-8">{t('join.cta')}</a>
        </div>
      </section>
    </>
  );
}
