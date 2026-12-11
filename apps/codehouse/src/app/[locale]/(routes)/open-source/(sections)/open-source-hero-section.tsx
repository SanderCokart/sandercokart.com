'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import { ArrowDownIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Reveal } from '@/components/reveal';

/** Open-source hero: the shelf introduction. CTAs anchor to the shelf and the FAQ on this page. */
export function OpenSourceHeroSection() {
  const t = useTranslations('OpenSourceProjects');
  const richText = useGlossaryRichText({ highlightClassName: 'text-brand dark:text-violet-300' });

  return (
    <section className="mx-auto max-w-6xl px-6 pt-14 pb-12 sm:px-10 sm:pt-20">
      <Reveal>
        <p className="text-sm font-semibold tracking-wide text-amber-700 uppercase dark:text-amber-300">
          {t('eyebrow')}
        </p>
        <h1 className="font-display mt-5 max-w-3xl text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
          {t.rich('hero_title', richText)}
        </h1>
        <p className="text-ink-soft mt-6 max-w-2xl text-lg text-pretty">{t('hero_description')}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            className="bg-brand hover:bg-brand-deep inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white shadow-sm transition-colors"
            href="#shelf">
            {t('hero_cta_projects')}
            <ArrowDownIcon aria-hidden className="size-4" />
          </a>
          <a
            className="border-ink/20 hover:border-brand hover:text-brand dark:border-cream/25 inline-flex items-center rounded-full border px-6 py-3 font-semibold transition-colors dark:hover:text-violet-300"
            href="#faq">
            {t('hero_cta_faq')}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
