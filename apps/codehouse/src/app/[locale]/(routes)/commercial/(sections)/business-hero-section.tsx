'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import { ArrowDownIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Reveal } from '@/components/reveal';

/**
 * Business hero on a fixed deep-ink ground (both colour schemes): cream serif type, amber
 * highlight, and an amber call to action that anchors straight to the quote form below.
 * Distinct from the light home/personal heroes on purpose — one site, four experiences.
 */
export function BusinessHeroSection() {
  const t = useTranslations('Business');
  const richText = useGlossaryRichText({ highlightClassName: 'text-amber-300' });

  return (
    <section className="bg-night text-cream">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-20 sm:px-10 sm:pt-24">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-amber-300 uppercase">{t('hero_eyebrow')}</p>
          <h1 className="font-display mt-5 max-w-3xl text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
            {t.rich('hero_title', richText)}
          </h1>
          <p className="text-cream/80 mt-6 max-w-xl text-lg text-pretty">{t('hero_description')}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              className="text-night inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold transition-colors hover:bg-amber-300"
              href="#ask-for-a-quote">
              {t('hero_cta_chat')}
              <ArrowDownIcon aria-hidden className="size-4" />
            </a>
            <a
              className="border-cream/35 text-cream hover:border-cream hover:bg-cream/10 inline-flex items-center rounded-full border px-6 py-3 font-semibold transition-colors"
              href="#examples">
              {t('hero_cta_examples')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
