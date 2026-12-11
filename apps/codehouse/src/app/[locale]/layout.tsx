import './globals.css';

import { EnvScript } from '@repo/runtime-env/env-script';
import { cn } from '@repo/ui/lib/utils';
import { getLocale } from 'next-intl/server';

import { Suspense } from 'react';
import { Geist_Mono, Instrument_Serif, Inter, Space_Grotesk } from 'next/font/google';
import localFont from 'next/font/local';

import type { ReactNode } from 'react';
import type { Metadata } from 'next';

import { SiteHeader } from '@/components/site-header';

import { env } from '@/env';
import { routing } from '@/i18n/routing';
import { GlobalProviders } from '@/providers/server.global-providers';

import { Footer } from './(components)/footer';

const LetsGoDigital = localFont({
  src: '../fonts/LetsGoDigital.ttf',
  variable: '--font-digital',
});

const fontSans = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
});

const fontDisplay = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-space',
  weight: ['400', '500', '700'],
});

const fontAccent = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-instrument',
  weight: '400',
  style: 'italic',
});

const fontMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(env.SITE_URL),
  title: {
    default: "Sander's CodeHouse — websites from your neighbour",
    template: "%s | Sander's CodeHouse",
  },
  description:
    "A neighbourly web studio by Sander. Fast, honest personal and business websites in English & Nederlands — generous portfolio pricing, and you own the code.",
  alternates: {
    canonical: '/en',
    languages: {
      en: '/en',
      nl: '/nl',
    },
  },
  verification: {
    google: 'dPDNIWNVFj_4vuPMESyYIF--2WitrHLfPQe2CTcz-Ok',
  },
  openGraph: {
    type: 'website',
    url: `${env.SITE_URL}/en`,
    siteName: "Sander's CodeHouse",
    title: "Sander's CodeHouse",
    description:
      "A neighbourly web studio by Sander. Fast, honest personal and business websites in English & Nederlands — generous portfolio pricing, and you own the code.",
  },
  twitter: {
    card: 'summary',
    title: "Sander's CodeHouse",
    description:
      "A neighbourly web studio by Sander. Fast, honest personal and business websites in English & Nederlands — generous portfolio pricing, and you own the code.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const bodyClassName = cn(
  fontMono.variable,
  fontSans.variable,
  fontDisplay.variable,
  fontAccent.variable,
  LetsGoDigital.variable,
  'font-sans antialiased',
  'flex min-h-dvh flex-col',
);

type RootLayoutParams = { children: ReactNode };

export default function RootLayout({ children }: RootLayoutParams) {
  return (
    <Suspense fallback={<RootLayoutFallback>{children}</RootLayoutFallback>}>
      <LocalizedRootLayout>{children}</LocalizedRootLayout>
    </Suspense>
  );
}

function RootLayoutFallback({ children }: { children: ReactNode }) {
  return (
    <html
      suppressHydrationWarning
      className="relative scroll-smooth"
      data-scroll-behavior="smooth"
      lang={routing.defaultLocale}>
      <head>
        <EnvScript />
      </head>
      <body className={bodyClassName}>
        <GlobalProviders>
          <SiteHeader />
          {children}
          <Footer />
        </GlobalProviders>
      </body>
    </html>
  );
}

async function LocalizedRootLayout({ children }: RootLayoutParams) {
  const locale = await getLocale();

  return (
    <html suppressHydrationWarning className="relative scroll-smooth" data-scroll-behavior="smooth" lang={locale}>
      <head>
        <EnvScript />
      </head>
      <body className={bodyClassName}>
        <GlobalProviders>
          <SiteHeader />
          {children}
          <Footer />
        </GlobalProviders>
      </body>
    </html>
  );
}

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}
