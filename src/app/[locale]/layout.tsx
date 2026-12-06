import type { Metadata } from 'next';
import { Inter, Libre_Baskerville } from 'next/font/google';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ThemeScript } from '@/components/theme/theme-script';
import { isLocale, locales } from '@/i18n/routing';
import { pick } from '@/lib/pick';
import './../globals.css';

const sans = Inter({ subsets: ['latin', 'latin-ext', 'cyrillic'], variable: '--font-sans-latin', display: 'swap' });
const serif = Libre_Baskerville({
  subsets: ['latin', 'latin-ext'], weight: ['400', '700'], variable: '--font-serif-latin', display: 'swap',
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: { default: t('homeTitle'), template: `%s | ${t('siteName')}` } };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <body>
        <ThemeScript />
        <NextIntlClientProvider locale={locale} messages={pick(messages, ['common', 'nav'])}>
          <SkipLink />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

async function SkipLink() {
  const t = await getTranslations('common');
  return (
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-primary focus:px-4 focus:py-3 focus:text-on-primary">
      {t('skip')}
    </a>
  );
}
