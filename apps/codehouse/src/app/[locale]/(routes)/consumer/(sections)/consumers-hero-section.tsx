import { ArrowRightIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { heroItem, heroStagger } from '@/lib/hero-reveal';
import { MotionDiv } from '@/lib/motion';

/**
 * Personal hero (v2): left-aligned editorial headline with Instrument Serif
 * italic accents, one amber pill CTA and one underlined link — like concept A.
 */
export function ConsumersHeroSection() {
  const t = useTranslations('BespokeHeroSection');
  const tr = useTranslations('Redesign');

  return (
    <section id="hero">
      <div className="mx-auto w-full max-w-7xl px-5 pt-14 pb-6 sm:px-8 sm:pt-20">
        <MotionDiv variants={heroStagger} initial="hidden" animate="show" className="flex flex-col items-start gap-7">
          <MotionDiv variants={heroItem}>
            <p className="font-mono text-brand-violet text-xs font-bold tracking-[0.2em] uppercase">{tr('pricing_eyebrow')}</p>
          </MotionDiv>
          <MotionDiv variants={heroItem}>
            <h1 className="font-display text-ink max-w-5xl text-[2.9rem] leading-[0.98] font-bold tracking-tight text-balance sm:text-7xl">
              {t.rich('title', {
                highlight: chunks => <span className="font-accent text-brand-violet font-normal italic">{chunks}</span>,
              })}
            </h1>
          </MotionDiv>
          <MotionDiv variants={heroItem} className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="#ask-for-a-quote"
              className="bg-sun text-ink hover:bg-sun-deep group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold shadow-md shadow-sun/30 transition-colors hover:text-white">
              {tr('hero_cta_primary')}
              <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#pricing"
              className="text-ink hover:text-brand-violet group inline-flex items-center gap-2 text-base font-bold underline decoration-sun decoration-2 underline-offset-8 transition-colors">
              {tr('hero_cta_pricing')}
              <ArrowRightIcon aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </MotionDiv>
          <MotionDiv variants={heroItem}>
            <p className="text-muted-foreground text-sm font-medium">{tr('consumer_hero_note')}</p>
          </MotionDiv>
        </MotionDiv>
      </div>
    </section>
  );
}
