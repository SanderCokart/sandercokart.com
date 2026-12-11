'use client';

import { ArrowRightIcon, MailIcon, PhoneIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { HouseMark } from '@/components/house-mark';

import { Link } from '@/i18n/navigation';
import { MotionDiv } from '@/lib/motion';

import { SectionHeading } from './section-heading';

/** Redesigned final CTA: deep-violet panel inviting a friendly first message. */
export function FinalCta() {
  const t = useTranslations('Redesign');

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16 sm:py-20 lg:px-8" aria-labelledby="cta-heading">
      <MotionDiv
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="bg-brand-violet relative overflow-hidden rounded-[2.5rem] px-6 py-14 shadow-2xl shadow-brand-violet/25 sm:px-12 sm:py-16">
        <HouseMark aria-hidden className="absolute -right-10 -bottom-14 w-64 rotate-6 opacity-15 sm:w-80" />
        <div className="relative flex flex-col items-center gap-7">
          <SectionHeading
            dark
            eyebrow={t('cta_eyebrow')}
            title={<span id="cta-heading">{t.rich('cta_title', { highlight: chunks => <span className="text-sun italic">{chunks}</span> })}</span>}
            subtitle={t('cta_text')}
          />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/consumer#ask-for-a-quote"
              className="bg-sun text-ink hover:bg-white group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold shadow-lg transition-colors">
              {t('cta_primary')}
              <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center rounded-full border-2 border-white/35 px-6 py-3.5 text-base font-bold text-white transition-colors hover:border-white hover:bg-white/10">
              {t('cta_secondary')}
            </Link>
          </div>
          <p className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-white/85">
            <a href="mailto:sandercokart.business@gmail.com" className="hover:text-sun inline-flex items-center gap-2 transition-colors">
              <MailIcon aria-hidden className="size-4" />
              sandercokart.business@gmail.com
            </a>
            <a href="tel:+31630137594" className="hover:text-sun inline-flex items-center gap-2 transition-colors">
              <PhoneIcon aria-hidden className="size-4" />
              +31 6 3013 7594
            </a>
          </p>
        </div>
      </MotionDiv>
    </section>
  );
}
