'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import { ArrowDownIcon, ArrowRightIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { PriceSticker } from '@/components/price-sticker';
import { Reveal } from '@/components/reveal';

import { Link } from '@/i18n/navigation';

/**
 * Home hero: the neighbourly pitch in the display serif, the honest portfolio note as a
 * pinned paper card, and a violet price sticker. Both calls to action act immediately —
 * the chat anchors to the inline form on this same page; the packages link is prefetched.
 */
export function HomeHeroSection() {
  const t = useTranslations('Home');
  const tPersonal = useTranslations('Personal');
  const richText = useGlossaryRichText({ highlightClassName: 'text-brand dark:text-violet-300' });

  return (
    <section className="mx-auto max-w-6xl px-6 pt-14 pb-16 sm:px-10 sm:pt-20 lg:pt-24">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-amber-700 uppercase dark:text-amber-300">
            {t('hero_eyebrow')}
          </p>
          <h1 className="font-display mt-5 text-5xl leading-[1.04] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {t.rich('hero_title', richText)}
          </h1>
          <p className="text-ink-soft mt-6 max-w-xl text-lg text-pretty">{t.rich('hero_description', richText)}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              className="bg-brand hover:bg-brand-deep inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white shadow-sm transition-colors"
              href="#ask-for-a-quote">
              {t('hero_cta_chat')}
              <ArrowDownIcon aria-hidden className="size-4" />
            </a>
            <Link
              className="border-ink/20 hover:border-brand hover:text-brand dark:border-cream/25 inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold transition-colors dark:hover:text-violet-300"
              href="/consumer"
              prefetch>
              {t('hero_cta_prices')}
              <ArrowRightIcon aria-hidden className="size-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal className="relative" delay={0.12}>
          <PriceSticker className="font-display absolute -top-7 -right-2 z-10 rotate-3 sm:right-6">
            <span className="block text-2xl font-semibold">{tPersonal('packages_basic_price')}</span>
          </PriceSticker>
          <div className="rotate-1 rounded-2xl border border-amber-700/25 bg-amber-50 p-6 pt-10 shadow-sm dark:border-amber-300/25 dark:bg-amber-400/10">
            <p className="text-base leading-relaxed text-pretty text-amber-950 dark:text-amber-50">{t('hero_note')}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
