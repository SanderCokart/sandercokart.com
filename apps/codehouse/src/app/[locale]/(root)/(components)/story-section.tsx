import { getTranslations } from 'next-intl/server';

import { BrandMark } from '@/components/brand-mark';
import { Reveal } from '@/components/reveal';

/** The neighbour story: why the prices are generous, and what the trade is. Set as a short letter, offset right. */
export async function StorySection() {
  const t = await getTranslations('Home');

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:px-10 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <Reveal>
          <BrandMark className="h-14 w-14" />
          <h2 className="font-display mt-6 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
            {t('story_title')}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="space-y-5 text-lg leading-relaxed text-pretty [&_p]:max-w-prose">
            <p>{t('story_text_1')}</p>
            <p>{t('story_text_2')}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
