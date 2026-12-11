'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import { useTranslations } from 'next-intl';

import { Reveal } from '@/components/reveal';

/** Three ownership promises for personal sites, with the CMS and SEO glossaries kept inline. */
export function PersonalWhySection() {
  const t = useTranslations('Personal');
  const richText = useGlossaryRichText({ highlightClassName: 'text-brand dark:text-violet-300' });

  const points = [
    { title: t('why_ownership_title'), text: t('why_ownership_text') },
    { title: t('why_edit_title'), text: t.rich('why_edit_text', richText) },
    { title: t('why_speed_title'), text: t.rich('why_speed_text', richText) },
  ] as const;

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:px-10">
      <Reveal>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t('why_title')}</h2>
      </Reveal>
      <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {points.map((point, index) => (
          <Reveal delay={index * 0.08} key={point.title}>
            <h3 className="font-display border-brand border-t-2 pt-4 text-xl font-semibold dark:border-violet-300">
              {point.title}
            </h3>
            <p className="text-ink-soft mt-3 text-pretty">{point.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
