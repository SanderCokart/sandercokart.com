import { cn } from '@repo/ui/lib/utils';
import { ArrowRightIcon, SparklesIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { heroItem, heroStagger } from '@/lib/hero-reveal';
import { MotionDiv } from '@/lib/motion';

/**
 * Redesigned personal-websites hero: centred display headline with violet
 * highlights, portfolio-pricing eyebrow, sunny CTAs and a friendly reassurance line.
 */
export function ConsumersHeroSection() {
  const t = useTranslations('BespokeHeroSection');
  const tr = useTranslations('Redesign');

  return (
    <section className={cn('relative overflow-hidden')} id="hero">
      <div aria-hidden className="bg-sun/25 absolute -top-20 left-1/2 size-96 -translate-x-1/2 rounded-full blur-3xl" />
      <MotionDiv
        variants={heroStagger}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 pt-14 pb-4 text-center sm:pt-20">
        <MotionDiv variants={heroItem}>
          <span className="bg-sun/25 text-sun-deep inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-widest uppercase">
            <SparklesIcon aria-hidden className="size-3.5" />
            {tr('pricing_eyebrow')}
          </span>
        </MotionDiv>
        <MotionDiv variants={heroItem}>
          <h1 className="font-display text-ink mx-auto max-w-4xl text-4xl leading-[1.05] font-bold text-balance sm:text-6xl">
            {t.rich('title', {
              highlight: chunks => <span className="text-brand-violet italic">{chunks}</span>,
            })}
          </h1>
        </MotionDiv>
        <MotionDiv variants={heroItem} className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="#ask-for-a-quote"
            className="bg-sun text-ink hover:bg-sun-deep group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold shadow-lg shadow-sun/40 transition-colors hover:text-white">
            {tr('hero_cta_primary')}
            <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="#pricing"
            className="border-brand-violet/25 bg-card text-brand-violet hover:bg-brand-violet inline-flex items-center rounded-full border-2 px-6 py-3.5 text-base font-bold transition-colors hover:text-white">
            {tr('hero_cta_pricing')}
          </Link>
        </MotionDiv>
        <MotionDiv variants={heroItem}>
          <p className="text-muted-foreground text-sm font-medium">{tr('consumer_hero_note')}</p>
        </MotionDiv>
      </MotionDiv>
    </section>
  );
}
