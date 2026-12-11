import { getTranslations } from 'next-intl/server';

import { Reveal } from '@/components/reveal';

/** Day-rate honesty, stated plainly instead of hidden behind a discovery phase. */
export async function FreelanceRateSection() {
  const t = await getTranslations('Freelance');

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:px-10">
      <Reveal>
        <div className="bg-brand/10 rounded-3xl p-7 sm:p-10 dark:bg-violet-300/10">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {t('rate_title')}
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-pretty">{t('rate_text')}</p>
        </div>
      </Reveal>
    </section>
  );
}
