'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import { useTranslations } from 'next-intl';

import { FaqList } from '@/components/faq-list';

export function FreelanceFaqSection({ className }: { className?: string }) {
  const t = useTranslations('Freelance');
  const richText = useGlossaryRichText({ highlightClassName: 'text-brand dark:text-violet-300' });

  return (
    <FaqList
      className={className}
      items={[
        { question: t.rich('faq_hours_question', richText), answer: t.rich('faq_hours_answer', richText) },
        { question: t.rich('faq_rate_question', richText), answer: t('faq_rate_answer') },
        { question: t.rich('faq_own_question', richText), answer: t('faq_own_answer') },
        { question: t.rich('faq_notice_question', richText), answer: t.rich('faq_notice_answer', richText) },
      ]}
      title={t('faq_title')}
    />
  );
}
