'use client';

import { cn } from '@repo/ui/lib/utils';
import { ArrowRightIcon, CheckIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { FaHouseUser, FaLaptopCode, FaOsi, FaStore } from 'react-icons/fa';

import type { ServiceId } from '@/lib/nav-links';

import { Link } from '@/i18n/navigation';
import { serviceHrefs } from '@/lib/nav-links';
import { MotionDiv } from '@/lib/motion';

import { serviceOfferings } from '../service-offerings';
import { SectionHeading, highlight } from './section-heading';

const serviceIcons: Record<ServiceId, typeof FaHouseUser> = {
  consumer: FaHouseUser,
  commercial: FaStore,
  freelance: FaLaptopCode,
  'open-source': FaOsi,
};

const priceKeys: Record<ServiceId, 'service_price_personal' | 'service_price_business' | 'service_price_freelance' | 'service_price_open'> = {
  consumer: 'service_price_personal',
  commercial: 'service_price_business',
  freelance: 'service_price_freelance',
  'open-source': 'service_price_open',
};

const iconTints: Record<ServiceId, string> = {
  consumer: 'bg-brand-emerald/20 text-emerald-700',
  commercial: 'bg-sky-100 text-sky-700',
  freelance: 'bg-fuchsia-100 text-fuchsia-700',
  'open-source': 'bg-amber-100 text-amber-700',
};

/** Redesigned services grid: one friendly card per service with price hint, highlights and CTA. */
export function Services() {
  const t = useTranslations('ServiceOfferingsSection');
  const tr = useTranslations('Redesign');

  return (
    <section id="services" className="scroll-mt-32" aria-labelledby="services-heading">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow={tr('services_eyebrow')}
          title={<span id="services-heading">{tr.rich('services_title', { highlight })}</span>}
          subtitle={tr('services_subtitle')}
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {serviceOfferings.map((offering, index) => {
            const Icon = serviceIcons[offering.id];
            return (
              <li key={offering.id} className="h-full">
              <MotionDiv
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.08 }}
                className="bg-card group flex h-full flex-col rounded-[1.75rem] border border-border p-6 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-violet/10 sm:p-7">
                <span className={cn('grid size-14 place-items-center rounded-2xl text-2xl', iconTints[offering.id])}>
                  <Icon aria-hidden />
                </span>
                <h3 className="font-display text-ink mt-5 text-2xl font-bold">{t(offering.title)}</h3>
                <p className="text-sun-deep mt-1.5 text-sm font-bold">{tr(priceKeys[offering.id])}</p>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{t(offering.description)}</p>
                <ul className="text-ink/85 mt-4 flex flex-col gap-2 text-sm">
                  {offering.features.slice(0, 4).map(feature => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckIcon aria-hidden className="text-brand-emerald mt-0.5 size-4 shrink-0" />
                      <span>{t(feature)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <Link
                    href={serviceHrefs[offering.id]}
                    className="bg-brand-violet text-primary-foreground hover:bg-sun hover:text-ink group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors">
                    {t('callToAction')}
                    <ArrowRightIcon aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </MotionDiv>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
