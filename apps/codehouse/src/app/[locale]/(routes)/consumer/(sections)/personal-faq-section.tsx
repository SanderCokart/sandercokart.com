'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import { useTranslations } from 'next-intl';

import { FaqList } from '@/components/faq-list';

/** Personal FAQ in the marginalia treatment; CMS and hosting answers keep their inline glossaries. */
export function PersonalFaqSection({ className }: { className?: string }) {
  const t = useTranslations('Personal');
  const richText = useGlossaryRichText({ highlightClassName: 'text-brand dark:text-violet-300' });

  return (
    <FaqList
      className={className}
      items={[
        { question: t('faq_cost_question'), answer: t('faq_cost_answer') },
        { question: t('faq_own_question'), answer: t('faq_own_answer') },
        { question: t('faq_edit_question'), answer: t.rich('faq_edit_answer', richText) },
        { question: t('faq_hosting_question'), answer: t.rich('faq_hosting_answer', richText) },
        { question: t('faq_changes_question'), answer: t('faq_changes_answer') },
        { question: t('faq_timeline_question'), answer: t('faq_timeline_answer') },
      ]}
      title={t('faq_title')}
    />
  );
}
