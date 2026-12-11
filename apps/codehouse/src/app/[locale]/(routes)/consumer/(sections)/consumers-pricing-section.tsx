'use client';

import { cn } from '@repo/ui/lib/utils';
import { Checkbox } from '@repo/ui/components/shadcn/checkbox';
import { Label } from '@repo/ui/components/shadcn/label';
import { ArrowRightIcon } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import { ComponentProps, FC, useState } from 'react';

import { Link } from '@/i18n/navigation';

type PackageId = 'basic' | 'standard' | 'premium';

const packageIds: PackageId[] = ['basic', 'standard', 'premium'];

const packageFeatures: Record<PackageId, string[]> = {
  basic: ['packages_basic_features_pageCount', 'packages_basic_features_responsiveDesign', 'packages_basic_features_seoSetup'],
  standard: [
    'packages_standard_features_pageCount',
    'packages_standard_features_contactForm',
    'packages_standard_features_imageGallery',
    'packages_standard_features_googleAnalytics',
  ],
  premium: [
    'packages_premium_features_pageCount',
    'packages_premium_features_blogFunctionality',
    'packages_premium_features_basicCms',
    'packages_premium_features_advancedSeo',
    'packages_premium_features_socialMedia',
  ],
};

/**
 * Personal pricing (v2): café-style dotted-leader price menu, then the
 * interactive estimator as plain hairline checkbox rows (same €499 base and
 * feature costs). No cards.
 */
export const ConsumersPricingSection: FC<ComponentProps<'section'>> = ({ className, ...props }) => {
  const t = useTranslations('BespokePricingSection');
  const tr = useTranslations('Redesign');
  const locale = useLocale();

  const basePrice = 499;
  const featureCosts: { [key: string]: number } = {
    performant: 100,
    hosting: 50,
    internationalization: 200,
    mobileFriendly: 50,
    uniqueDesign: 300,
    iterativeDevelopment: 400,
    customizable: 250,
    accessible: 150,
  };

  const [selectedFeatures, setSelectedFeatures] = useState<{ [key: string]: boolean }>({
    performant: false,
    hosting: false,
    internationalization: false,
    mobileFriendly: false,
    uniqueDesign: false,
    iterativeDevelopment: false,
    customizable: false,
    accessible: false,
  });

  const calculateTotalPrice = () => {
    let total = basePrice;
    for (const feature in selectedFeatures) {
      if (selectedFeatures[feature]) {
        total += featureCosts[feature] || 0;
      }
    }
    return total;
  };

  const totalPrice = calculateTotalPrice();
  const maxPrice = 3000;

  const handleFeatureChange = (feature: string, checked: boolean) => {
    setSelectedFeatures(prev => ({
      ...prev,
      [feature]: checked,
    }));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR',
    }).format(value);
  };

  return (
    <section className={cn('scroll-mt-32', className)} id="pricing" {...props}>
      <div className="flex flex-col items-start gap-4">
        <p className="font-mono text-brand-violet text-xs font-bold tracking-[0.2em] uppercase">{tr('pricing_eyebrow')}</p>
        <h2 className="font-display text-ink max-w-3xl text-4xl leading-[1.04] font-bold tracking-tight text-balance sm:text-5xl">
          {t('title')}
        </h2>
        <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">{tr('consumer_pricing_heading_note')}</p>
      </div>

      <ul className="mt-10">
        {packageIds.map(id => {
          const popular = id === 'standard';
          return (
            <li key={id} className="border-b border-border py-7 first:border-t">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                <h3 className="font-display text-ink text-2xl font-bold tracking-tight sm:text-3xl">
                  {t(`packages_${id}_title` as 'packages_basic_title')}
                  {popular ? (
                    <span className="text-sun-deep font-accent ml-2 text-3xl italic" aria-label={`(${tr('pricing_popular')})`}>
                      *
                    </span>
                  ) : null}
                </h3>
                <span aria-hidden className="border-ink/35 mb-1 min-w-8 flex-1 border-b-2 border-dotted" />
                <p className={cn('font-display text-xl font-bold whitespace-nowrap sm:text-2xl', popular ? 'text-brand-violet' : 'text-ink')}>
                  {t(`packages_${id}_price` as 'packages_basic_price')}
                </p>
              </div>
              <p className="text-muted-foreground mt-2 max-w-2xl leading-relaxed">
                {t(`packages_${id}_description` as 'packages_basic_description')}
              </p>
              <p className="text-ink/75 mt-2.5 max-w-3xl text-sm leading-relaxed font-medium">
                {packageFeatures[id].map(feature => t(feature as 'packages_basic_title')).join('  ·  ')}
              </p>
              {popular ? <p className="text-sun-deep mt-3 text-sm font-bold">* {tr('pricing_popular')}</p> : null}
            </li>
          );
        })}
      </ul>
      <p className="text-muted-foreground mt-6 max-w-2xl text-sm leading-relaxed">{tr('pricing_note')}</p>

      <div className="mt-16">
        <p className="font-mono text-brand-violet text-xs font-bold tracking-[0.2em] uppercase">{tr('calculator_eyebrow')}</p>
        <h3 className="font-display text-ink mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t('calculator_title')}</h3>
        <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">{t('calculator_description')}</p>

        <div className="mt-8 border-t border-border">
          {Object.keys(featureCosts).map(feature => (
            <div key={feature} className="border-border flex items-baseline gap-3 border-b py-3.5">
              <Checkbox
                id={feature}
                checked={selectedFeatures[feature]}
                onCheckedChange={(checked: boolean) => handleFeatureChange(feature, checked)}
                disabled={totalPrice + (featureCosts[feature] || 0) > maxPrice && !selectedFeatures[feature]}
                className="translate-y-0.5"
              />
              <Label htmlFor={feature} className="flex flex-1 cursor-baseline items-baseline gap-3 text-base font-medium whitespace-nowrap">
                <span className="whitespace-normal">{t(`calculator_features_${feature}` as 'calculator_features_performant')}</span>
                <span aria-hidden className="border-ink/25 hidden min-w-8 flex-1 border-b-2 border-dotted sm:block" />
                <span className="text-muted-foreground font-mono text-sm whitespace-nowrap">+{formatCurrency(featureCosts[feature] || 0)}</span>
              </Label>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <p className="font-display text-brand-violet text-3xl font-bold tracking-tight sm:text-4xl">
            {t('calculator_total', { total: formatCurrency(totalPrice) })}
          </p>
          <Link
            href="#ask-for-a-quote"
            className="bg-sun text-ink hover:bg-sun-deep group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold shadow-md shadow-sun/30 transition-colors hover:text-white">
            {t('calculator_contactCta')}
            <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {totalPrice > maxPrice && (
          <p className="text-sun-deep mt-4 max-w-xl font-semibold">{t('calculator_maxPriceReached')}</p>
        )}
        <p className="text-muted-foreground mt-4 text-sm">{t('calculator_note', { maxPrice: formatCurrency(maxPrice) })}</p>
      </div>
    </section>
  );
};
