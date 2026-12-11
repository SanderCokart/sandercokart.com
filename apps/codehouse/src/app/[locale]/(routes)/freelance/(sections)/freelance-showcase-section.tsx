'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import { ArrowRightIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Reveal } from '@/components/reveal';

import { Link } from '@/i18n/navigation';

/**
 * Shipped work, told in text: the NaWijzer platform end-to-end (questionnaire experience plus
 * admin tooling) and a pointer to the open-source shelf. No screenshot mock-UIs — the old
 * dashboard/questionnaire illustrations were deleted with the old design.
 */
export function FreelanceShowcaseSection() {
  const t = useTranslations('Freelance');
  const richText = useGlossaryRichText({ highlightClassName: 'text-brand dark:text-violet-300' });

  const highlights = [
    { title: t('showcase_scope_title'), text: t('showcase_scope_description') },
    { title: t('showcase_delivery_title'), text: t('showcase_delivery_description') },
    { title: t('showcase_outcome_title'), text: t('showcase_outcome_description') },
  ] as const;

  return (
    <section className="mx-auto max-w-6xl scroll-mt-24 px-6 py-14 sm:px-10 sm:py-20" id="work">
      <Reveal>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {t('showcase_title')}
        </h2>
        <p className="text-ink-soft mt-3 max-w-2xl text-pretty">{t.rich('showcase_description', richText)}</p>
      </Reveal>

      <Reveal delay={0.08}>
        <article className="bg-night text-cream mt-10 rounded-3xl p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-night rounded-full bg-amber-400 px-3 py-1 text-xs font-bold tracking-wide uppercase">
              {t('showcase_project_badge')}
            </span>
            <p className="text-cream/70 text-sm">{t('showcase_project_subtitle')}</p>
          </div>
          <h3 className="font-display mt-5 text-3xl font-semibold sm:text-4xl">{t('showcase_project_title')}</h3>
          <p className="text-cream/80 mt-4 max-w-2xl text-pretty">{t('showcase_project_description')}</p>

          <div className="border-cream/15 mt-8 grid gap-6 border-t pt-8 sm:grid-cols-3">
            {highlights.map(highlight => (
              <div key={highlight.title}>
                <h4 className="font-display text-lg font-semibold text-amber-300">{highlight.title}</h4>
                <p className="text-cream/75 mt-2 text-sm text-pretty">{highlight.text}</p>
              </div>
            ))}
          </div>
        </article>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="border-ink/10 bg-paper-raised dark:border-cream/15 mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-6 sm:p-7">
          <div>
            <h3 className="font-display text-xl font-semibold">{t('showcase_opensource_title')}</h3>
            <p className="text-ink-soft mt-1 max-w-xl text-pretty">{t('showcase_opensource_text')}</p>
          </div>
          <Link
            className="bg-brand hover:bg-brand-deep inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold text-white transition-colors"
            href="/open-source"
            prefetch>
            <ArrowRightIcon aria-hidden className="size-4" />
            {t('showcase_opensource_cta')}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
