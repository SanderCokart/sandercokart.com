'use client';

import { cn } from '@repo/ui/lib/utils';
import { CheckIcon } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { useMemo, useState } from 'react';

import { Reveal } from '@/components/reveal';

/** One-time add-on prices for the estimator, in euros. Mobile-friendly is always included (€0). */
const ADD_ONS = [
  { key: 'estimator_features_uniqueDesign', price: 250 },
  { key: 'estimator_features_customizable', price: 200 },
  { key: 'estimator_features_performant', price: 150 },
  { key: 'estimator_features_accessible', price: 150 },
  { key: 'estimator_features_hosting', price: 100 },
  { key: 'estimator_features_internationalization', price: 300 },
  { key: 'estimator_features_mobileFriendly', price: 0 },
] as const;

const BASE_PRICE = 499;
const MAX_PRICE = 3000;

/**
 * The estimator, redesigned as a friendly checklist: tap what you fancy, watch the total move.
 * Starts from the €499 basic package (a published fact) and caps at €3000, where it hands over
 * to a custom quote — the same ceiling the old calculator used.
 */
export function PersonalEstimatorSection() {
  const t = useTranslations('Personal');
  const locale = useLocale();
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());

  const formatter = useMemo(
    () => new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }),
    [locale],
  );

  const addOnsTotal = ADD_ONS.filter(addOn => selected.has(addOn.key)).reduce((sum, addOn) => sum + addOn.price, 0);
  const rawTotal = BASE_PRICE + addOnsTotal;
  const capped = rawTotal > MAX_PRICE;
  const total = Math.min(rawTotal, MAX_PRICE);

  function toggle(key: string) {
    setSelected(previous => {
      const next = new Set(previous);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:px-10 sm:py-20">
      <Reveal>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {t('estimator_title')}
        </h2>
        <p className="text-ink-soft mt-3 max-w-2xl text-pretty">{t('estimator_description')}</p>
      </Reveal>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Reveal>
          <ul className="flex flex-wrap gap-2.5">
            {ADD_ONS.map(addOn => {
              const active = selected.has(addOn.key);
              return (
                <li key={addOn.key}>
                  <button
                    aria-pressed={active}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors',
                      active
                        ? 'border-brand bg-brand text-white'
                        : 'border-ink/20 bg-paper-raised hover:border-brand hover:text-brand dark:border-cream/25 dark:hover:text-violet-300',
                    )}
                    onClick={() => toggle(addOn.key)}
                    type="button">
                    {active ? <CheckIcon aria-hidden className="size-4" /> : null}
                    {t(addOn.key)}
                    <span className={active ? 'text-white/80' : 'text-ink-soft'}>
                      {addOn.price === 0 ? t('estimator_included') : `+ ${formatter.format(addOn.price)}`}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border-ink/10 bg-paper-raised dark:border-cream/15 rounded-3xl border p-6 sm:p-7">
            <p className="flex items-baseline justify-between gap-4">
              <span>{t('estimator_base')}</span>
              <span className="font-medium">{formatter.format(BASE_PRICE)}</span>
            </p>
            {addOnsTotal > 0 ? (
              <p className="mt-2 flex items-baseline justify-between gap-4">
                <span>{t('estimator_addons')}</span>
                <span className="font-medium">+ {formatter.format(addOnsTotal)}</span>
              </p>
            ) : null}
            <p className="font-display border-ink/10 dark:border-cream/15 mt-5 border-t pt-5 text-2xl font-semibold">
              {t('estimator_total', { total: formatter.format(total) })}
            </p>
            {capped ? (
              <p className="text-brand mt-3 text-sm text-pretty dark:text-violet-300">{t('estimator_max')}</p>
            ) : (
              <p className="text-ink-soft mt-3 text-sm text-pretty">{t('estimator_note', { maxPrice: MAX_PRICE })}</p>
            )}
            <a
              className="bg-brand hover:bg-brand-deep mt-6 inline-block rounded-full px-6 py-3 font-semibold text-white transition-colors"
              href="#ask-for-a-quote">
              {t('estimator_cta')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
