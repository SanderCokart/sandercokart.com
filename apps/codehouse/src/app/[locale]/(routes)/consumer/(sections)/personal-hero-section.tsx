'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import { ArrowDownIcon, ArrowRightIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { PriceSticker } from '@/components/price-sticker';
import { Reveal } from '@/components/reveal';

/** Personal hero: poster-like serif headline, the €499 sticker doing the honest talking, chat anchors the form. */
export function PersonalHeroSection() {
  const t = useTranslations('Personal');
  const richText = useGlossaryRichText({ highlightClassName: 'text-brand dark:text-violet-300' });

  return (
    <section className="mx-auto max-w-6xl px-6 pt-14 pb-14 sm:px-10 sm:pt-20">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-amber-700 uppercase dark:text-amber-300">
            {t('hero_eyebrow')}
          </p>
          <h1 className="font-display mt-5 text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
            {t.rich('hero_title', richText)}
          </h1>
          <p className="text-ink-soft mt-6 max-w-xl text-lg text-pretty">{t.rich('hero_description', richText)}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              className="bg-brand hover:bg-brand-deep inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white shadow-sm transition-colors"
              href="#ask-for-a-quote">
              {t('hero_cta_chat')}
              <ArrowDownIcon aria-hidden className="size-4" />
            </a>
            <a
              className="border-ink/20 hover:border-brand hover:text-brand dark:border-cream/25 inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold transition-colors dark:hover:text-violet-300"
              href="#packages">
              {t('hero_cta_packages')}
              <ArrowRightIcon aria-hidden className="size-4" />
            </a>
          </div>
        </Reveal>

        <Reveal className="flex flex-col items-start gap-6 lg:items-end" delay={0.12}>
          <PriceSticker className="font-display">
            <span className="block text-3xl font-semibold">{t('packages_basic_price')}</span>
          </PriceSticker>
          <p className="max-w-xs rounded-2xl border border-amber-700/25 bg-amber-50 p-5 text-pretty text-amber-950 dark:border-amber-300/25 dark:bg-amber-400/10 dark:text-amber-50">
            {t('hero_note')}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
