import { getLocale, getTranslations } from 'next-intl/server';

import type { Metadata } from 'next';

import { env } from '@/env';
import { getOpenSourceProjectsWithVersions } from '@/lib/github-source-versions';

import { OpenSourceFaqSection } from './(sections)/open-source-faq-section';
import { OpenSourceHeroSection } from './(sections)/open-source-hero-section';
import { OpenSourceShelfSection } from './(sections)/open-source-shelf-section';

const OPEN_GRAPH_LOCALES = { en: 'en_US', nl: 'nl_NL', de: 'de_DE' } as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations('OpenSourceMetadata');
  const title = t('title');
  const description = t('description');
  const path = `/${locale}/open-source`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        en: '/en/open-source',
        nl: '/nl/open-source',
        de: '/de/open-source',
      },
    },
    openGraph: {
      type: 'website',
      url: `${env.SITE_URL}${path}`,
      siteName: "Sander's CodeHouse",
      title,
      description,
      locale: OPEN_GRAPH_LOCALES[locale],
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

export default async function Page() {
  const projects = await getOpenSourceProjectsWithVersions();

  return (
    <main className="grow">
      <OpenSourceHeroSection />
      <OpenSourceShelfSection projects={projects} />
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <OpenSourceFaqSection className="pb-20" />
      </div>
    </main>
  );
}
