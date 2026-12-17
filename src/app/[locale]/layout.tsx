import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Oswald, Inter } from 'next/font/google';
import Script from 'next/script';

import { routing } from '@/i18n/routing';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import BookingFab from '@/components/ui/BookingFab';

import { PHONE } from '@/config/contact';
import { SITE_URL } from '@/config/site';
import { DEFAULT_LOCALE } from '@/config/locales';
import { MAX_PRICE, MIN_PRICE, SERVICE_VALUES } from '@/lib/serviceValues';

import '../globals.css';

const oswald = Oswald({
  weight: '700',
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const OG_LOCALE: Record<string, string> = {
  bg: 'bg_BG',
  en: 'en_US',
  ru: 'ru_RU',
  uk: 'uk_UA',
};

// Prerender the four supported locales at build time and 404 anything else,
// so every route can be statically generated.
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });

  const description = t('description', SERVICE_VALUES);

  return {
    title: t('title'),
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
        'x-default': `/${DEFAULT_LOCALE}`,
      },
    },
    openGraph: {
      type: 'website',
      url: `${SITE_URL}/${locale}`,
      siteName: 'Eliza Barber',
      title: t('title'),
      description,
      images: [{ url: `${SITE_URL}/images/hero.jpg` }],
      locale: OG_LOCALE[locale] ?? locale,
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description,
      images: [`${SITE_URL}/images/hero.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon.ico',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);

  const tContact = await getTranslations({ locale, namespace: 'contact' });

  const PERSON_LD = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Eliza Baidak',
    jobTitle: 'Barber',
    address: {
      '@type': 'PostalAddress',
      addressLocality: tContact('city'),
      addressCountry: tContact('country'),
    },
  };

  const LOCAL_BUSINESS_LD = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Eliza Baidak — Barber',
    image: `${SITE_URL}/images/hero.jpg`,
    url: SITE_URL,
    telephone: PHONE.replace(/\s/g, ''),
    address: {
      '@type': 'PostalAddress',
      streetAddress: tContact('street'),
      addressLocality: tContact('city'),
      addressCountry: tContact('country'),
    },
    openingHours: ['Tu 10:00-20:00', 'We 10:00-20:00', 'Th 10:00-20:00', 'Fr 10:00-20:00', 'Sa 10:00-20:00'],
    priceRange: `€${MIN_PRICE}–€${MAX_PRICE}`,
  };

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${oswald.variable} ${inter.variable}`}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main>{children}</main>
          <Footer />
          <BookingFab />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_LD) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_LD) }}
          />

          <Analytics />
          <SpeedInsights />

          <Script id="clarity-analytics" strategy="afterInteractive">{`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xcxmt7ekky");
          `}</Script>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
