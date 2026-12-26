import { getLocale } from 'next-intl/server';

import type { ReactNode } from 'react';

import { CachedPageContent } from '../../_ppr/cached-page-content';

type PrivacyLayoutProps = {
  children: ReactNode;
};

export default async function PrivacyLayout({ children }: PrivacyLayoutProps) {
  const locale = await getLocale();

  return <CachedPageContent locale={locale}>{children}</CachedPageContent>;
}
