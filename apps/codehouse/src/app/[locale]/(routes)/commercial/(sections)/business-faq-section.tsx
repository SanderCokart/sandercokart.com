'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import { useTranslations } from 'next-intl';

import { FaqList } from '@/components/faq-list';

export function BusinessFaqSection({ className }: { className?: string }) {
  const t = useTranslations('Business');
  const richText = useGlossaryRichText({ highlightClassName: 'text-brand dark:text-violet-300' });

  return (
    <FaqList
      className={className}
      items={[
        { question: t('faq_cost_question'), answer: t('faq_cost_answer') },
        { question: t('faq_own_question'), answer: t('faq_own_answer') },
        { question: t('faq_tools_question'), answer: t.rich('faq_tools_answer', richText) },
        { question: t('faq_changes_question'), answer: t('faq_changes_answer') },
      ]}
      title={t('faq_title')}
    />
  );
}
