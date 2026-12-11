'use client';

import { useTranslations } from 'next-intl';

import { MotionDiv } from '@/lib/motion';

import { SectionHeading, highlight } from './section-heading';

const reasons = [
  { title: 'why_1_title', text: 'why_1_text' },
  { title: 'why_2_title', text: 'why_2_text' },
  { title: 'why_3_title', text: 'why_3_text' },
  { title: 'why_4_title', text: 'why_4_text' },
] as const;

/**
 * Why neighbour (v2): definition-list rows. Bold term on the left, plain
 * sentence on the right, hairlines between — no icon cards.
 */
export function WhyNeighbour() {
  const t = useTranslations('Redesign');

  return (
    <section className="border-y border-border" aria-labelledby="why-heading">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow={t('why_eyebrow')}
          title={<span id="why-heading">{t.rich('why_title', { highlight })}</span>}
          subtitle={t('why_subtitle')}
        />
        <dl className="mt-12 border-t border-border">
          {reasons.map((reason, index) => (
            <MotionDiv
              key={reason.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.06 }}
              className="grid gap-1.5 border-b border-border py-6 sm:grid-cols-[22rem_1fr] sm:gap-10 sm:py-7">
              <dt className="font-display text-ink text-xl font-bold tracking-tight">{t(reason.title)}</dt>
              <dd className="text-muted-foreground max-w-2xl text-lg leading-relaxed">{t(reason.text)}</dd>
            </MotionDiv>
          ))}
        </dl>
      </div>
    </section>
  );
}
