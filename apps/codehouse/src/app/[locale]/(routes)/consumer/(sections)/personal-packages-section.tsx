import { cn } from '@repo/ui/lib/utils';
import { CheckIcon } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

import { Reveal } from '@/components/reveal';

type PackageTranslation = Awaited<ReturnType<typeof getTranslations<'Personal'>>>;

function packageFeatures(t: PackageTranslation, id: 'basic' | 'standard' | 'premium'): string[] {
  if (id === 'basic') {
    return [
      t('packages_basic_features_pageCount'),
      t('packages_basic_features_responsiveDesign'),
      t('packages_basic_features_seoSetup'),
    ];
  }
  if (id === 'standard') {
    return [
      t('packages_standard_features_pageCount'),
      t('packages_standard_features_contactForm'),
      t('packages_standard_features_googleAnalytics'),
      t('packages_standard_features_imageGallery'),
    ];
  }
  return [
    t('packages_premium_features_pageCount'),
    t('packages_premium_features_basicCms'),
    t('packages_premium_features_blogFunctionality'),
    t('packages_premium_features_advancedSeo'),
    t('packages_premium_features_socialMedia'),
  ];
}

/** The three personal packages at their published one-time prices. Middle tier carries the violet. */
export async function PersonalPackagesSection() {
  const t = await getTranslations('Personal');

  const packages = [
    { id: 'basic' as const, featured: false },
    { id: 'standard' as const, featured: true },
    { id: 'premium' as const, featured: false },
  ];

  return (
    <section className="mx-auto max-w-6xl scroll-mt-24 px-6 py-14 sm:px-10 sm:py-20" id="packages">
      <Reveal>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {t('packages_title')}
        </h2>
      </Reveal>

      <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
        {packages.map((pkg, index) => (
          <Reveal className="h-full" delay={index * 0.08} key={pkg.id}>
            <article
              className={cn(
                'flex h-full flex-col rounded-3xl border p-7',
                pkg.featured
                  ? 'border-brand bg-brand shadow-brand/20 text-white shadow-xl'
                  : 'border-ink/10 bg-paper-raised dark:border-cream/15',
              )}>
              <h3 className="font-display text-2xl font-semibold">{t(`packages_${pkg.id}_title`)}</h3>
              <p className={cn('mt-2 text-pretty', pkg.featured ? 'text-white/85' : 'text-ink-soft')}>
                {t(`packages_${pkg.id}_description`)}
              </p>
              <p className="font-display mt-6 text-4xl font-semibold">{t(`packages_${pkg.id}_price`)}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {packageFeatures(t, pkg.id).map(feature => (
                  <li className="flex items-start gap-2.5" key={feature}>
                    <CheckIcon
                      aria-hidden
                      className={cn(
                        'mt-0.5 size-5 shrink-0',
                        pkg.featured ? 'text-amber-300' : 'text-brand dark:text-violet-300',
                      )}
                    />
                    <span className="text-pretty">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                className={cn(
                  'mt-8 inline-block rounded-full px-5 py-2.5 text-center font-semibold transition-colors',
                  pkg.featured ? 'text-brand hover:bg-cream bg-white' : 'bg-brand hover:bg-brand-deep text-white',
                )}
                href="#ask-for-a-quote">
                {t('packages_cta')}
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
