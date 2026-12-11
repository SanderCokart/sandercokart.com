'use client';

import { cn } from '@repo/ui/lib/utils';
import { ArrowRightIcon, BadgeCheckIcon, CheckIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { MotionDiv } from '@/lib/motion';

import { SectionHeading, highlight } from './section-heading';

type Package = {
  id: 'basic' | 'standard' | 'premium';
  popular?: boolean;
};

/** Personal-website packages, reusing the existing BespokePricingSection copy and prices. */
const packages: Package[] = [{ id: 'basic' }, { id: 'standard', popular: true }, { id: 'premium' }];

/** Redesigned pricing: three generous portfolio-priced tiers with the middle one highlighted. */
export function Pricing() {
  const t = useTranslations('BespokePricingSection');
  const tr = useTranslations('Redesign');

  return (
    <section id="pricing" className="scroll-mt-32" aria-labelledby="pricing-heading">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow={tr('pricing_eyebrow')}
          title={<span id="pricing-heading">{tr.rich('pricing_title', { highlight })}</span>}
          subtitle={tr('pricing_subtitle')}
        />

        <ul className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <li key={pkg.id} className="h-full">
              <MotionDiv
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.1 }}
                className={cn(
                  'relative flex h-full flex-col rounded-[2rem] p-7 shadow-sm sm:p-8',
                  pkg.popular
                    ? 'bg-brand-violet text-primary-foreground shadow-xl shadow-brand-violet/30 lg:-my-4 lg:py-12'
                    : 'bg-card text-card-foreground border border-border hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-violet/10',
                )}>
                {pkg.popular ? (
                  <span className="bg-sun text-ink absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold tracking-widest whitespace-nowrap uppercase shadow-md">
                    <BadgeCheckIcon aria-hidden className="size-4" />
                    {tr('pricing_popular')}
                  </span>
                ) : null}
                <h3 className="font-display text-2xl font-bold">{t(`packages_${pkg.id}_title` as 'packages_basic_title')}</h3>
                <p className={cn('font-display mt-4 text-4xl font-bold', pkg.popular ? 'text-sun' : 'text-brand-violet')}>
                  {t(`packages_${pkg.id}_price` as 'packages_basic_price')}
                </p>
                <p className={cn('mt-3 leading-relaxed', pkg.popular ? 'text-primary-foreground/85' : 'text-muted-foreground')}>
                  {t(`packages_${pkg.id}_description` as 'packages_basic_description')}
                </p>
                <ul className={cn('mt-6 flex flex-col gap-2.5 text-sm font-medium', pkg.popular ? 'text-primary-foreground/90' : 'text-ink/85')}>
                  {packageFeatures(pkg.id).map(feature => (
                    <li key={feature.key} className="flex items-start gap-2">
                      <CheckIcon aria-hidden className={cn('mt-0.5 size-4 shrink-0', pkg.popular ? 'text-sun' : 'text-brand-emerald')} />
                      <span>{t(feature.key)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Link
                    href="/consumer#ask-for-a-quote"
                    className={cn(
                      'group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold transition-colors',
                      pkg.popular
                        ? 'bg-sun text-ink hover:bg-white'
                        : 'bg-brand-violet text-primary-foreground hover:bg-sun hover:text-ink',
                    )}>
                    {tr('pricing_cta')}
                    <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </MotionDiv>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-2 text-center">
          <p className="text-muted-foreground text-sm leading-relaxed">{tr('pricing_note')}</p>
          <p className="text-ink/80 text-sm font-semibold text-balance">{tr('pricing_guarantee')}</p>
        </div>
      </div>
    </section>
  );
}

type PackageFeatureKey =
  | 'packages_basic_features_pageCount'
  | 'packages_basic_features_responsiveDesign'
  | 'packages_basic_features_seoSetup'
  | 'packages_standard_features_pageCount'
  | 'packages_standard_features_contactForm'
  | 'packages_standard_features_imageGallery'
  | 'packages_standard_features_googleAnalytics'
  | 'packages_premium_features_pageCount'
  | 'packages_premium_features_blogFunctionality'
  | 'packages_premium_features_basicCms'
  | 'packages_premium_features_advancedSeo'
  | 'packages_premium_features_socialMedia';

const featuresByPackage: Record<Package['id'], readonly PackageFeatureKey[]> = {
  basic: [
    'packages_basic_features_pageCount',
    'packages_basic_features_responsiveDesign',
    'packages_basic_features_seoSetup',
  ],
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

function packageFeatures(id: Package['id']): { key: PackageFeatureKey }[] {
  return featuresByPackage[id].map(key => ({ key }));
}
