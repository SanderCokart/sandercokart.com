'use client';

import { HeartHandshakeIcon, KeyRoundIcon, LanguagesIcon, MessagesSquareIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { MotionDiv } from '@/lib/motion';

import { SectionHeading, highlight } from './section-heading';

const reasons = [
  { icon: MessagesSquareIcon, title: 'why_1_title', text: 'why_1_text' },
  { icon: LanguagesIcon, title: 'why_2_title', text: 'why_2_text' },
  { icon: KeyRoundIcon, title: 'why_3_title', text: 'why_3_text' },
  { icon: HeartHandshakeIcon, title: 'why_4_title', text: 'why_4_text' },
] as const;

/** Redesigned "neighbourly difference": four reasons neighbours choose a prosumer over an agency. */
export function WhyNeighbour() {
  const t = useTranslations('Redesign');

  return (
    <section className="border-y border-border bg-secondary/60" aria-labelledby="why-heading">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow={t('why_eyebrow')}
          title={<span id="why-heading">{t.rich('why_title', { highlight })}</span>}
          subtitle={t('why_subtitle')}
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <li key={reason.title} className="h-full">
                <MotionDiv
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.08 }}
                  className="bg-card flex h-full flex-col rounded-[1.75rem] border border-border p-6 shadow-sm sm:p-7">
                  <span className="bg-sun/30 text-sun-deep grid size-12 place-items-center rounded-2xl">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <h3 className="font-display text-ink mt-4 text-xl font-bold">{t(reason.title)}</h3>
                  <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed">{t(reason.text)}</p>
                </MotionDiv>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
