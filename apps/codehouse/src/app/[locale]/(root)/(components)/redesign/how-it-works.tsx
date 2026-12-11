'use client';

import { useTranslations } from 'next-intl';

import { MotionDiv } from '@/lib/motion';

import { SectionHeading, highlight } from './section-heading';

const steps = [
  { numeral: '1', title: 'how_step_1_title', text: 'how_step_1_text' },
  { numeral: '2', title: 'how_step_2_title', text: 'how_step_2_text' },
  { numeral: '3', title: 'how_step_3_title', text: 'how_step_3_text' },
] as const;

/**
 * How it works (v2): three steps as open columns divided by vertical hairlines,
 * with oversized Instrument Serif numerals. No boxes.
 */
export function HowItWorks() {
  const t = useTranslations('Redesign');

  return (
    <section className="border-y border-border" aria-labelledby="how-heading">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow={t('how_eyebrow')}
          title={<span id="how-heading">{t.rich('how_title', { highlight })}</span>}
          subtitle={t('how_subtitle')}
        />
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
          {steps.map((step, index) => (
            <li key={step.numeral} className={index > 0 ? 'md:border-l md:border-border md:pl-10' : ''}>
              <MotionDiv
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.08 }}
                className="flex flex-col gap-3">
                <span aria-hidden className="font-accent text-sun-deep text-7xl leading-none italic">
                  {step.numeral}
                </span>
                <h3 className="font-display text-ink text-2xl font-bold tracking-tight">{t(step.title)}</h3>
                <p className="text-muted-foreground max-w-sm leading-relaxed">{t(step.text)}</p>
              </MotionDiv>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
