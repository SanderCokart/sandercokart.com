import { getLocale, getTranslations } from 'next-intl/server';

import type { ReactNode } from 'react';
import type { Metadata } from 'next';

import { env } from '@/env';
import { SUPPORT_EMAIL } from '@/lib/contact-emails';

/** In reading order. Each one has a `<name>_title` and a `<name>_text`. Keep them true: they describe what really happens. */
const topics = ['who', 'what', 'why', 'howlong', 'where', 'helpers', 'ai', 'cookies', 'rights'] as const;

const linkClassName = 'text-foreground hover:text-accent font-medium underline underline-offset-4 transition-colors';

const richText = {
  email: () => (
    <a className={linkClassName} href={`mailto:${SUPPORT_EMAIL}`}>
      {SUPPORT_EMAIL}
    </a>
  ),
  phone: () => (
    <a className={`${linkClassName} whitespace-nowrap`} href="tel:+31630137594">
      06 30 13 75 94
    </a>
  ),
  authority: (chunks: ReactNode) => (
    <a className={linkClassName} href="https://www.autoriteitpersoonsgegevens.nl" rel="noreferrer" target="_blank">
      {chunks}
    </a>
  ),
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations('PrivacyPage');

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: { en: '/en/privacy', nl: '/nl/privacy' },
    },
    openGraph: {
      type: 'website',
      url: `${env.SITE_URL}/${locale}/privacy`,
      siteName: "Sander's CodeHouse",
      title: t('title'),
      description: t('description'),
      locale: locale === 'nl' ? 'nl_NL' : 'en_US',
    },
  };
}

export default async function Page() {
  const t = await getTranslations('PrivacyPage');

  return (
    <main className="grow">
      <article className="container max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold text-balance uppercase sm:text-5xl">{t('title')}</h1>
        <p className="mt-6 text-lg">{t('intro')}</p>
        {topics.map(topic => (
          <section key={topic} aria-labelledby={topic} className="mt-10">
            <h2 className="scroll-mt-20 text-xl font-bold sm:text-2xl" id={topic}>
              {t(`${topic}_title`)}
            </h2>
            <p className="text-muted-foreground mt-2 leading-relaxed">{t.rich(`${topic}_text`, richText)}</p>
          </section>
        ))}
        <p className="text-muted-foreground mt-12 text-sm">{t('updated')}</p>
      </article>
    </main>
  );
}
