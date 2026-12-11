'use client';

import { Button } from '@repo/ui/components/shadcn/button';
import { cn } from '@repo/ui/lib/utils';
import { useTranslations } from 'next-intl';

import type { ComponentProps, FC } from 'react';

import { heroItem, heroStagger } from '@/lib/hero-reveal';
import { MotionDiv } from '@/lib/motion';

export const OpenSourceHeroSection: FC<ComponentProps<'section'>> = ({ className, ...props }) => {
  const t = useTranslations('OpenSourceHero');

  return (
    <section
      className={cn('pt-14 pb-6 sm:pt-20', className)}
      id="hero"
      {...props}>
      <article className="container flex max-w-5xl flex-col items-center gap-8">
        <MotionDiv className="flex flex-col items-center gap-6" variants={heroStagger} initial="hidden" animate="show">

          <MotionDiv variants={heroItem}>
            <h1 className="font-display text-ink mx-auto max-w-4xl text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl">
              {t.rich('title', {
                highlight: chunks => <span className="font-accent text-brand-violet font-normal italic">{chunks}</span>,
              })}
            </h1>
          </MotionDiv>

          <MotionDiv variants={heroItem}>
            <p className="text-muted-foreground mx-auto max-w-2xl text-center text-lg text-balance">
              {t('description')}
            </p>
          </MotionDiv>

          <MotionDiv variants={heroItem} className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" nativeButton={false} render={<a href="#projects" />}>
              {t('cta_primary')}
            </Button>
            <Button variant="outline" size="lg" nativeButton={false} render={<a href="#faq" />}>
              {t('cta_secondary')}
            </Button>
          </MotionDiv>
        </MotionDiv>
      </article>
    </section>
  );
};
