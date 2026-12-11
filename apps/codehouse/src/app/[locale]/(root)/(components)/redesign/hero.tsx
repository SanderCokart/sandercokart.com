'use client';

import { ArrowRightIcon, CheckIcon, SparklesIcon, ZapIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { HouseMark } from '@/components/house-mark';

import { Link } from '@/i18n/navigation';
import { heroItem, heroStagger } from '@/lib/hero-reveal';
import { MotionDiv } from '@/lib/motion';

import { highlight } from './section-heading';

/** Redesigned home hero: neighbourly headline, sunny CTAs, trust chips and a friendly browser mock. */
export function Hero() {
  const t = useTranslations('Redesign');
  const chips = [t('chip_own'), t('chip_fast'), t('chip_no_lockin'), t('chip_languages')];

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-brand-emerald/15 absolute -top-24 -right-24 size-96 rounded-full blur-3xl" />
      <div aria-hidden className="bg-sun/25 absolute top-64 -left-32 size-80 rounded-full blur-3xl" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pt-14 pb-16 sm:pt-20 lg:grid-cols-2 lg:px-8 lg:pt-24 lg:pb-24">
        <MotionDiv variants={heroStagger} initial="hidden" animate="show" className="flex flex-col items-start gap-6">
          <MotionDiv variants={heroItem}>
            <span className="bg-sun/25 text-sun-deep inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-widest uppercase">
              <SparklesIcon aria-hidden className="size-3.5" />
              {t('hero_eyebrow')}
            </span>
          </MotionDiv>
          <MotionDiv variants={heroItem}>
            <h1 className="font-display text-ink max-w-xl text-[2.75rem] leading-[1.02] font-bold text-balance sm:text-6xl lg:text-7xl">
              {t.rich('hero_title', { highlight })}
            </h1>
          </MotionDiv>
          <MotionDiv variants={heroItem}>
            <p className="text-muted-foreground max-w-xl text-lg leading-relaxed text-pretty sm:text-xl">{t('hero_subtitle')}</p>
          </MotionDiv>
          <MotionDiv variants={heroItem} className="flex flex-wrap items-center gap-3">
            <Link
              href="/consumer#ask-for-a-quote"
              className="bg-sun text-ink hover:bg-sun-deep group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold shadow-lg shadow-sun/40 transition-all hover:text-white">
              {t('hero_cta_primary')}
              <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#pricing"
              className="border-brand-violet/25 bg-card text-brand-violet hover:bg-brand-violet inline-flex items-center rounded-full border-2 px-6 py-3.5 text-base font-bold transition-colors hover:text-white">
              {t('hero_cta_pricing')}
            </Link>
          </MotionDiv>
          <MotionDiv variants={heroItem}>
            <p className="text-muted-foreground text-sm font-medium">{t('hero_cta_note')}</p>
          </MotionDiv>
          <MotionDiv variants={heroItem}>
            <ul className="flex flex-wrap gap-2" aria-label="Highlights">
              {chips.map(chip => (
                <li
                  key={chip}
                  className="bg-card text-ink inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm font-semibold shadow-sm">
                  <CheckIcon aria-hidden className="size-4 text-brand-emerald" />
                  {chip}
                </li>
              ))}
            </ul>
          </MotionDiv>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 32, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="bg-card relative overflow-hidden rounded-[2rem] border border-border shadow-2xl shadow-brand-violet/15">
            <div className="border-border flex items-center gap-3 border-b px-5 py-3.5">
              <span aria-hidden className="flex gap-1.5">
                <span className="size-3 rounded-full bg-red-400" />
                <span className="size-3 rounded-full bg-yellow-400" />
                <span className="size-3 rounded-full bg-green-400" />
              </span>
              <span className="bg-muted text-muted-foreground mx-auto rounded-full px-4 py-1 font-mono text-xs">
                yourwebsite.nl
              </span>
              <HouseMark className="w-7" />
            </div>
            <div className="flex flex-col gap-4 px-6 py-7 sm:px-8 sm:py-9">
              <p className="font-display text-ink text-2xl leading-snug font-bold text-balance sm:text-3xl">{t('hero_mock_title')}</p>
              <p className="text-muted-foreground max-w-sm leading-relaxed">{t('hero_mock_subtitle')}</p>
              <span className="bg-brand-violet text-primary-foreground mt-1 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold">
                {t('hero_mock_button')}
                <ArrowRightIcon aria-hidden className="size-4" />
              </span>
              <div aria-hidden className="mt-3 grid grid-cols-3 gap-3">
                <span className="bg-sun/30 h-16 rounded-2xl sm:h-20" />
                <span className="bg-brand-emerald/25 h-16 rounded-2xl sm:h-20" />
                <span className="bg-brand-violet/15 h-16 rounded-2xl sm:h-20" />
              </div>
            </div>
          </div>

          <div className="bg-card absolute -top-4 -right-2 flex items-center gap-2 rounded-full border border-border py-2 pr-4 pl-2.5 shadow-lg sm:-right-5">
            <span className="bg-sun text-ink grid size-7 place-items-center rounded-full">
              <ZapIcon aria-hidden className="size-4" />
            </span>
            <span className="text-ink text-sm font-bold">{t('hero_mock_badge')}</span>
          </div>
          <div className="bg-card absolute -bottom-5 -left-2 flex items-center gap-2.5 rounded-full border border-border py-2 pr-4 pl-2 shadow-lg sm:-left-6">
            <span className="bg-brand-violet text-primary-foreground font-display grid size-8 place-items-center rounded-full text-sm font-bold">
              S
            </span>
            <span className="text-ink max-w-44 text-xs leading-tight font-bold">{t('hero_mock_owner')}</span>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
