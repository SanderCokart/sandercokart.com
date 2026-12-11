'use client';

import { cn } from '@repo/ui/lib/utils';
import { Checkbox } from '@repo/ui/components/shadcn/checkbox';
import { Label } from '@repo/ui/components/shadcn/label';
import { ArrowRightIcon, BadgeCheckIcon, CheckIcon } from 'lucide-react';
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
 * Redesigned personal pricing: generous portfolio-priced packages on top,
 * with the interactive estimator kept below (same €499 base and feature costs).
 */
export const ConsumersPricingSection: FC<ComponentProps<'section'>> = ({ className, ...props }) => {
  const t = useTranslations('BespokePricingSection');
  const tr = useTranslations('Redesign');
  const locale = useLocale();

  const basePrice = 499; // Base price for a simple website
  const featureCosts: { [key: string]: number } = {
    performant: 100,
    hosting: 50,
    internationalization: 200,
    mobileFriendly: 50,
    uniqueDesign: 300,
    iterativeDevelopment: 400, // Monthly fee in the copy; kept in the estimator total as before.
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
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="bg-sun/25 text-sun-deep inline-flex rounded-full px-3.5 py-1.5 text-xs font-bold tracking-widest uppercase">
          {tr('pricing_eyebrow')}
        </span>
        <h2 className="font-display text-ink max-w-3xl text-3xl leading-[1.08] font-bold text-balance sm:text-5xl">
          {t('title')}
        </h2>
        <p className="text-muted-foreground max-w-2xl leading-relaxed">{tr('consumer_pricing_heading_note')}</p>
      </div>

      <ul className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
        {packageIds.map(id => {
          const popular = id === 'standard';
          return (
            <li key={id} className="h-full">
              <div
                className={cn(
                  'relative flex h-full flex-col rounded-[2rem] p-7 shadow-sm sm:p-8',
                  popular
                    ? 'bg-brand-violet text-primary-foreground shadow-xl shadow-brand-violet/30 lg:-my-4 lg:py-12'
                    : 'bg-card text-card-foreground border border-border',
                )}>
                {popular ? (
                  <span className="bg-sun text-ink absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold tracking-widest whitespace-nowrap uppercase shadow-md">
                    <BadgeCheckIcon aria-hidden className="size-4" />
                    {tr('pricing_popular')}
                  </span>
                ) : null}
                <h3 className="font-display text-2xl font-bold">{t(`packages_${id}_title` as 'packages_basic_title')}</h3>
                <p className={cn('font-display mt-4 text-4xl font-bold', popular ? 'text-sun' : 'text-brand-violet')}>
                  {t(`packages_${id}_price` as 'packages_basic_price')}
                </p>
                <p className={cn('mt-3 leading-relaxed', popular ? 'text-primary-foreground/85' : 'text-muted-foreground')}>
                  {t(`packages_${id}_description` as 'packages_basic_description')}
                </p>
                <ul className={cn('mt-6 flex flex-col gap-2.5 text-sm font-medium', popular ? 'text-primary-foreground/90' : 'text-ink/85')}>
                  {packageFeatures[id].map(feature => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckIcon aria-hidden className={cn('mt-0.5 size-4 shrink-0', popular ? 'text-sun' : 'text-brand-emerald')} />
                      <span>{t(feature as 'packages_basic_title')}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Link
                    href="#ask-for-a-quote"
                    className={cn(
                      'group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold transition-colors',
                      popular
                        ? 'bg-sun text-ink hover:bg-white'
                        : 'bg-brand-violet text-primary-foreground hover:bg-sun hover:text-ink',
                    )}>
                    {tr('pricing_cta')}
                    <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="text-muted-foreground mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed">{tr('pricing_note')}</p>

      {/* Interactive pricing estimator */}
      <div className="bg-card text-card-foreground mt-14 rounded-[2rem] border border-border p-6 shadow-sm sm:p-9">
        <h3 className="font-display text-ink text-center text-2xl font-bold sm:text-3xl">{t('calculator_title')}</h3>
        <p className="text-muted-foreground mx-auto mt-3 mb-7 max-w-xl text-center leading-relaxed">{t('calculator_description')}</p>

        <div className="mb-7 grid grid-cols-1 gap-3 md:grid-cols-2">
          {Object.keys(featureCosts).map(feature => (
            <div
              key={feature}
              className="border-border bg-muted/50 has-checked:border-sun has-checked:bg-sun/10 flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors">
              <Checkbox
                id={feature}
                checked={selectedFeatures[feature]}
                onCheckedChange={(checked: boolean) => handleFeatureChange(feature, checked)}
                disabled={totalPrice + (featureCosts[feature] || 0) > maxPrice && !selectedFeatures[feature]}
              />
              <Label htmlFor={feature} className="cursor-pointer text-sm font-medium">
                {t(`calculator_features_${feature}` as 'calculator_features_performant')} ({formatCurrency(featureCosts[feature] || 0)})
              </Label>
            </div>
          ))}
        </div>

        <p className="font-display text-brand-violet text-center text-3xl font-bold sm:text-4xl">
          {t('calculator_total', { total: formatCurrency(totalPrice) })}
        </p>

        {totalPrice > maxPrice && (
          <p className="bg-destructive text-destructive-foreground mx-auto mt-4 max-w-xl rounded-2xl p-3 text-center font-medium">
            {t('calculator_maxPriceReached')}
          </p>
        )}

        <p className="text-muted-foreground mt-4 text-center text-sm">{t('calculator_note', { maxPrice: formatCurrency(maxPrice) })}</p>

        <Link
          href="#ask-for-a-quote"
          className="bg-sun text-ink hover:bg-sun-deep mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold shadow-lg shadow-sun/30 transition-colors hover:text-white">
          {t('calculator_contactCta')}
          <ArrowRightIcon aria-hidden className="size-5" />
        </Link>
      </div>
    </section>
  );
};
