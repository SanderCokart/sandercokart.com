'use client';

import { cn } from '@repo/ui/lib/utils';
import { ArrowRightIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { MotionDiv } from '@/lib/motion';

import { SectionHeading, highlight } from './section-heading';

type Package = {
  id: 'basic' | 'standard' | 'premium';
  popular?: boolean;
};

const packages: Package[] = [{ id: 'basic' }, { id: 'standard', popular: true }, { id: 'premium' }];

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
 * Pricing (v2, from generated concept B): a café-style price menu. Package name
 * and price joined by a dotted leader, what's included as one quiet line beneath,
 * the popular pick marked with a sunny asterisk — no cards.
 */
export function Pricing() {
  const t = useTranslations('BespokePricingSection');
  const tr = useTranslations('Redesign');

  return (
    <section id="pricing" className="scroll-mt-32" aria-labelledby="pricing-heading">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow={tr('pricing_eyebrow')}
          title={<span id="pricing-heading">{tr.rich('pricing_title', { highlight })}</span>}
          subtitle={tr('pricing_subtitle')}
        />

        <ul className="mt-12">
          {packages.map((pkg, index) => (
            <li key={pkg.id}>
            <MotionDiv
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.08 }}
              className="border-b border-border py-7 first:border-t">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                <h3 className="font-display text-ink text-2xl font-bold tracking-tight sm:text-3xl">
                  {t(`packages_${pkg.id}_title` as 'packages_basic_title')}
                  {pkg.popular ? (
                    <span className="text-sun-deep font-accent ml-2 text-3xl italic" aria-label={`(${tr('pricing_popular')})`}>
                      *
                    </span>
                  ) : null}
                </h3>
                <span aria-hidden className="border-ink/35 mb-1 min-w-8 flex-1 border-b-2 border-dotted" />
                <p className={cn('font-display text-xl font-bold whitespace-nowrap sm:text-2xl', pkg.popular ? 'text-brand-violet' : 'text-ink')}>
                  {t(`packages_${pkg.id}_price` as 'packages_basic_price')}
                </p>
              </div>
              <p className="text-muted-foreground mt-2 max-w-2xl leading-relaxed">
                {t(`packages_${pkg.id}_description` as 'packages_basic_description')}
              </p>
              <p className="text-ink/75 mt-2.5 max-w-3xl text-sm leading-relaxed font-medium">
                {featuresByPackage[pkg.id].map(feature => t(feature)).join('  ·  ')}
              </p>
              {pkg.popular ? (
                <p className="text-sun-deep mt-3 text-sm font-bold">* {tr('pricing_popular')}</p>
              ) : null}
            </MotionDiv>
            </li>
          ))}
        </ul>

        <MotionDiv
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link
            href="/consumer#ask-for-a-quote"
            className="bg-sun text-ink hover:bg-sun-deep group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold shadow-md shadow-sun/30 transition-colors hover:text-white">
            {tr('pricing_cta')}
            <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <p className="text-muted-foreground max-w-xl text-sm leading-relaxed">{tr('pricing_note')}</p>
        </MotionDiv>
        <p className="text-ink/80 mt-5 max-w-2xl font-semibold text-pretty">{tr('pricing_guarantee')}</p>
      </div>
    </section>
  );
}
