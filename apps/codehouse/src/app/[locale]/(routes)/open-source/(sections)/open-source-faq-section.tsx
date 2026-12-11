'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import { useTranslations } from 'next-intl';

import { FaqList } from '@/components/faq-list';

export function OpenSourceFaqSection({ className }: { className?: string }) {
  const t = useTranslations('OpenSourceProjects');
  const richText = useGlossaryRichText({ highlightClassName: 'text-brand dark:text-violet-300' });

  return (
    <FaqList
      className={className}
      items={[
        { question: t.rich('faq_license_question', richText), answer: t('faq_license_answer') },
        { question: t.rich('faq_download_question', richText), answer: t('faq_download_answer') },
        { question: t.rich('faq_contribute_question', richText), answer: t('faq_contribute_answer') },
        { question: t.rich('faq_support_question', richText), answer: t('faq_support_answer') },
      ]}
      title={t('faq_title')}
    />
  );
}
