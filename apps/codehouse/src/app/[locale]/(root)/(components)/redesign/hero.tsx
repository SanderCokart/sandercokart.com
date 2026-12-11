'use client';

import { ArrowRightIcon, HouseIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { heroItem, heroStagger } from '@/lib/hero-reveal';
import { MotionDiv } from '@/lib/motion';

import { highlight } from './section-heading';

/**
 * Hero (v2, from generated concept A): oversized Space Grotesk headline with an
 * Instrument Serif italic accent word, plain paragraph, one amber pill CTA and
 * one underlined link — followed by a scrolling price marquee (from concept B).
 * No cards, no chips, no browser mock.
 */
export function Hero() {
  const t = useTranslations('Redesign');
  const marqueeItems = [t('service_price_personal'), t('chip_own'), t('chip_no_lockin'), t('chip_languages'), t('chip_fast')];

  return (
    <section>
      <div className="mx-auto w-full max-w-7xl px-5 pt-14 pb-12 sm:px-8 sm:pt-20 sm:pb-16">
        <MotionDiv variants={heroStagger} initial="hidden" animate="show" className="flex flex-col items-start gap-7">
          <MotionDiv variants={heroItem}>
            <p className="font-mono text-brand-violet text-xs font-bold tracking-[0.2em] uppercase">{t('hero_eyebrow')}</p>
          </MotionDiv>
          <MotionDiv variants={heroItem}>
            <h1 className="font-display text-ink max-w-5xl text-[2.9rem] leading-[0.98] font-bold tracking-tight text-balance sm:text-7xl lg:text-[6.5rem]">
              {t.rich('hero_title', { highlight })}
            </h1>
          </MotionDiv>
          <MotionDiv variants={heroItem}>
            <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed text-pretty sm:text-xl">{t('hero_subtitle')}</p>
          </MotionDiv>
          <MotionDiv variants={heroItem} className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/consumer#ask-for-a-quote"
              className="bg-sun text-ink hover:bg-sun-deep group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold shadow-md shadow-sun/30 transition-colors hover:text-white">
              {t('hero_cta_primary')}
              <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#pricing"
              className="text-ink hover:text-brand-violet group inline-flex items-center gap-2 text-base font-bold underline decoration-sun decoration-2 underline-offset-8 transition-colors">
              {t('hero_cta_pricing')}
              <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </MotionDiv>
          <MotionDiv variants={heroItem}>
            <p className="text-muted-foreground text-sm font-medium">{t('hero_cta_note')}</p>
          </MotionDiv>
        </MotionDiv>
      </div>

      <div className="border-sun-deep/30 bg-sun/20 overflow-hidden border-y py-3" aria-hidden>
        <div className="flex w-max motion-safe:animate-marquee">
          {[0, 1].map(copy => (
            <p key={copy} className="flex shrink-0 items-center">
              {marqueeItems.concat(marqueeItems).map((item, index) => (
                <span key={`${copy}-${index}`} className="text-ink flex items-center text-sm font-bold tracking-wide whitespace-nowrap">
                  <span className="px-5">{item}</span>
                  <HouseIcon aria-hidden className="text-brand-violet size-4" />
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
