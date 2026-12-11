import { getTranslations } from 'next-intl/server';

import { Reveal } from '@/components/reveal';

/** The growth promise as one calm statement — deliberately not a sequence of stages. */
export async function BusinessScaleSection() {
  const t = await getTranslations('Business');

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:px-10">
      <Reveal>
        <div className="border-brand border-l-4 pl-6 sm:pl-10 dark:border-violet-300">
          <h2 className="font-display max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            {t('scale_title')}
          </h2>
          <p className="text-ink-soft mt-5 max-w-2xl text-lg text-pretty">{t('scale_description')}</p>
          <p className="text-brand mt-4 max-w-2xl font-medium text-pretty dark:text-violet-300">
            {t('scale_footnote')}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
