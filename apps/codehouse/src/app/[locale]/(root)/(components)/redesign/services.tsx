'use client';

import { ArrowRightIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import type { ServiceId } from '@/lib/nav-links';

import { Link } from '@/i18n/navigation';
import { serviceHrefs } from '@/lib/nav-links';
import { MotionDiv } from '@/lib/motion';

import { serviceOfferings } from '../service-offerings';
import { SectionHeading, highlight } from './section-heading';

const priceKeys: Record<
  ServiceId,
  'service_price_personal' | 'service_price_business' | 'service_price_freelance' | 'service_price_open'
> = {
  consumer: 'service_price_personal',
  commercial: 'service_price_business',
  freelance: 'service_price_freelance',
  'open-source': 'service_price_open',
};

/**
 * Services (v2, from generated concept A): a typographic index. Each service is
 * one full-width hairline row — number, name, description, amber price, arrow —
 * with the whole row as the link. No cards.
 */
export function Services() {
  const t = useTranslations('ServiceOfferingsSection');
  const tr = useTranslations('Redesign');

  return (
    <section id="services" className="scroll-mt-32" aria-labelledby="services-heading">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow={tr('services_eyebrow')}
          title={<span id="services-heading">{tr.rich('services_title', { highlight })}</span>}
          subtitle={tr('services_subtitle')}
        />
        <ul className="mt-12 border-t border-border">
          {serviceOfferings.map((offering, index) => (
            <li key={offering.id}>
            <MotionDiv
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.06 }}>
              <Link
                href={serviceHrefs[offering.id]}
                className="group hover:bg-sun/10 grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-1 border-b border-border px-2 py-6 transition-colors sm:grid-cols-[3.5rem_1fr_1.4fr_auto_2rem] sm:items-center sm:gap-x-6 sm:px-4 sm:py-7">
                <span aria-hidden className="font-mono text-muted-foreground text-sm font-bold">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-ink group-hover:text-brand-violet text-2xl font-bold tracking-tight transition-colors sm:text-3xl">
                  {t(offering.title)}
                </span>
                <span className="text-muted-foreground hidden max-w-md text-base leading-relaxed sm:block">
                  {t(offering.description)}
                </span>
                <span className="text-sun-deep col-start-2 text-sm font-bold sm:col-start-auto sm:text-base">
                  {tr(priceKeys[offering.id])}
                </span>
                <ArrowRightIcon
                  aria-hidden
                  className="text-ink size-6 justify-self-end transition-all group-hover:translate-x-1 group-hover:text-brand-violet"
                />
                <span className="text-muted-foreground col-span-3 mt-1 text-sm leading-relaxed sm:hidden">
                  {t(offering.description)}
                </span>
              </Link>
            </MotionDiv>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
