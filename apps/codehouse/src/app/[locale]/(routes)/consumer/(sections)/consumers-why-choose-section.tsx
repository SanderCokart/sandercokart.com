'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@repo/ui/components/shadcn/accordion';
import { cn } from '@repo/ui/lib/utils';
import { useTranslations } from 'next-intl';

import { ComponentProps, FC } from 'react';

import { MotionDiv } from '@/lib/motion';

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

/**
 * Why custom (v2): left-aligned editorial heading, reasons as definition rows
 * separated by hairlines, and a plain FAQ accordion — no cards.
 */
export const ConsumersWhyChooseSection: FC<ComponentProps<'section'>> = ({ className, ...props }) => {
  const t = useTranslations('BespokeWhyChooseSection');
  const tr = useTranslations('Redesign');
  const richText = useGlossaryRichText();

  const reasons = [
    { title: 'features_uniqueness_title', description: 'features_uniqueness_description' },
    { title: 'features_scalability_title', description: 'features_scalability_description' },
    { title: 'features_ownership_title', description: 'features_ownership_description' },
    { title: 'features_performance_title', description: 'features_performance_description' },
    { title: 'features_security_title', description: 'features_security_description' },
    { title: 'features_support_title', description: 'features_support_description' },
  ] as const;

  const faqs = [
    { question: 'faq_ownership_question', answer: 'faq_ownership_answer' },
    { question: 'faq_hosting_question', answer: 'faq_hosting_answer' },
    { question: 'faq_updates_question', answer: 'faq_updates_answer' },
    { question: 'faq_content_editing_question', answer: 'faq_content_editing_answer' },
    { question: 'faq_design_question', answer: 'faq_design_answer' },
    { question: 'faq_performance_question', answer: 'faq_performance_answer' },
    { question: 'faq_mobile_accessibility_question', answer: 'faq_mobile_accessibility_answer' },
  ] as const;

  return (
    <section className={cn('flex scroll-mt-32 flex-col', className)} id="why-choose-consumers" {...props}>
      <MotionDiv className="flex flex-col gap-5" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
        <p className="font-mono text-brand-violet text-xs font-bold tracking-[0.2em] uppercase">{tr('consumer_why_eyebrow')}</p>
        <h2 className="font-display text-ink max-w-3xl text-4xl leading-[1.04] font-bold tracking-tight text-balance sm:text-5xl">{t('title')}</h2>
        <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">{t.rich('description', richText)}</p>
      </MotionDiv>

      <dl className="mt-10 border-t border-border">
        {reasons.map((reason, index) => (
          <MotionDiv
            key={reason.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.05 }}
            className="grid gap-1.5 border-b border-border py-6 sm:grid-cols-[20rem_1fr] sm:gap-10">
            <dt className="font-display text-ink text-xl font-bold tracking-tight">{t(reason.title)}</dt>
            <dd className="text-muted-foreground max-w-2xl leading-relaxed">{t.rich(reason.description, richText)}</dd>
          </MotionDiv>
        ))}
      </dl>

      <MotionDiv variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} className="scroll-mt-32" id="faq">
        <h3 className="font-display text-ink mt-12 mb-2 text-2xl font-bold tracking-tight sm:text-3xl">{t('faq_title')}</h3>
        <Accordion multiple className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`faq-${index}`} className="border-border">
              <AccordionTrigger className="text-left">
                <span className="flex-1">{t.rich(faq.question, richText)}</span>
              </AccordionTrigger>
              <AccordionContent>{t.rich(faq.answer, richText)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </MotionDiv>
    </section>
  );
};
