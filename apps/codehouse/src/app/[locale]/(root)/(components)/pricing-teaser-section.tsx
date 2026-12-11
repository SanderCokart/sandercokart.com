import { ArrowRightIcon } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

import { Reveal } from '@/components/reveal';

import { Link } from '@/i18n/navigation';
import { serviceHrefs } from '@/lib/nav-links';

/** Personal package prices, out in the open on the home page — the facts themselves live in the Personal namespace. */
export async function PricingTeaserSection() {
  const t = await getTranslations('Home');
  const tPersonal = await getTranslations('Personal');

  const packages = [
    {
      title: tPersonal('packages_basic_title'),
      price: tPersonal('packages_basic_price'),
      description: tPersonal('packages_basic_description'),
    },
    {
      title: tPersonal('packages_standard_title'),
      price: tPersonal('packages_standard_price'),
      description: tPersonal('packages_standard_description'),
    },
    {
      title: tPersonal('packages_premium_title'),
      price: tPersonal('packages_premium_price'),
      description: tPersonal('packages_premium_description'),
    },
  ] as const;

  return (
    <section className="bg-paper-raised border-ink/10 dark:border-cream/10 border-y">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-10 sm:py-20">
        <Reveal>
          <h2 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {t('pricing_title')}
          </h2>
          <p className="text-ink-soft mt-3 max-w-2xl text-pretty">{t('pricing_note')}</p>
        </Reveal>

        <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.title} delay={index * 0.07}>
              <div
                className={
                  index === 1 ? 'border-brand border-l-2 pl-5' : 'border-ink/15 dark:border-cream/20 border-l-2 pl-5'
                }>
                <h3 className="font-display text-xl font-semibold">{pkg.title}</h3>
                <p className="font-display text-brand mt-2 text-3xl font-semibold dark:text-violet-300">{pkg.price}</p>
                <p className="text-ink-soft mt-2 text-pretty">{pkg.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <Link
            className="text-brand mt-10 inline-flex items-center gap-2 font-semibold hover:underline hover:underline-offset-4 dark:text-violet-300"
            href={serviceHrefs.consumer}
            prefetch>
            {t('pricing_cta')}
            <ArrowRightIcon aria-hidden className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
