'use client';

import { CoffeeIcon, KeyRoundIcon, RocketIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { MotionDiv } from '@/lib/motion';

import { SectionHeading, highlight } from './section-heading';

const steps = [
  { icon: CoffeeIcon, number: '01', title: 'how_step_1_title', text: 'how_step_1_text' },
  { icon: RocketIcon, number: '02', title: 'how_step_2_title', text: 'how_step_2_text' },
  { icon: KeyRoundIcon, number: '03', title: 'how_step_3_title', text: 'how_step_3_text' },
] as const;

/** Redesigned "how it works": three friendly steps from first chat to owning your site. */
export function HowItWorks() {
  const t = useTranslations('Redesign');

  return (
    <section className="bg-secondary/60 border-y border-border" aria-labelledby="how-heading">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow={t('how_eyebrow')}
          title={<span id="how-heading">{t.rich('how_title', { highlight })}</span>}
          subtitle={t('how_subtitle')}
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.number} className="h-full">
              <MotionDiv
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.1 }}
                className="bg-card relative flex h-full flex-col rounded-[1.75rem] border border-border p-7 shadow-sm">
                <span
                  aria-hidden
                  className="font-display text-sun absolute top-5 right-6 text-4xl font-bold opacity-60">
                  {step.number}
                </span>
                <span className="bg-brand-violet text-primary-foreground grid size-14 place-items-center rounded-2xl">
                  <Icon aria-hidden className="size-7" />
                </span>
                <h3 className="font-display text-ink mt-5 text-2xl font-bold">{t(step.title)}</h3>
                <p className="text-muted-foreground mt-3 leading-relaxed">{t(step.text)}</p>
              </MotionDiv>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
