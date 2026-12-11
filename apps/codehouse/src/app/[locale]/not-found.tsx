import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

export default function NotFoundPage() {
  const t = useTranslations('NotFoundPage');

  return (
    <main className="grid flex-1 place-items-center px-6 py-24">
      <div className="text-center">
        <p aria-hidden className="font-display text-brand text-7xl font-semibold sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-semibold text-balance">{t('message')}</h1>
        <Link
          className="bg-brand hover:bg-brand-deep mt-8 inline-block rounded-full px-6 py-3 font-semibold text-white transition-colors"
          href="/"
          prefetch>
          {t('back-to-front')}
        </Link>
      </div>
    </main>
  );
}
