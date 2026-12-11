'use client';

import { ArrowRightIcon, MailIcon, PhoneIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { MotionDiv } from '@/lib/motion';

import { SectionHeading } from './section-heading';

/**
 * Final CTA (v2): a full-bleed violet band — edge to edge, no rounded panel —
 * with an oversized headline mixing Space Grotesk and Instrument Serif italic.
 */
export function FinalCta() {
  const t = useTranslations('Redesign');

  return (
    <section className="bg-brand-violet" aria-labelledby="cta-heading">
      <MotionDiv
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mx-auto flex w-full max-w-7xl flex-col gap-9 px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          dark
          eyebrow={t('cta_eyebrow')}
          title={
            <span id="cta-heading">
              {t.rich('cta_title', {
                highlight: chunks => <span className="font-accent text-sun font-normal italic">{chunks}</span>,
              })}
            </span>
          }
          subtitle={t('cta_text')}
        />
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/consumer#ask-for-a-quote"
            className="bg-sun text-ink hover:bg-white group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold shadow-lg transition-colors">
            {t('cta_primary')}
            <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="#services"
            className="text-white underline decoration-white/40 decoration-2 underline-offset-8 transition-colors hover:decoration-sun">
            {t('cta_secondary')}
          </Link>
        </div>
        <p className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm font-semibold text-white/85">
          <a href="mailto:sandercokart.business@gmail.com" className="hover:text-sun inline-flex items-center gap-2 transition-colors">
            <MailIcon aria-hidden className="size-4" />
            sandercokart.business@gmail.com
          </a>
          <a href="tel:+31630137594" className="hover:text-sun inline-flex items-center gap-2 transition-colors">
            <PhoneIcon aria-hidden className="size-4" />
            +31 6 3013 7594
          </a>
        </p>
      </MotionDiv>
    </section>
  );
}
