import { getTranslations } from 'next-intl/server';

import { FaqList } from '@/components/faq-list';

import { AskForAQuote } from '../(routes)/consumer/(sections)/ask-for-a-quote';
import { DoorsSection } from './(components)/doors-section';
import { HomeHeroSection } from './(components)/home-hero-section';
import { PricingTeaserSection } from './(components)/pricing-teaser-section';
import { StorySection } from './(components)/story-section';

export default async function LandingPage() {
  const t = await getTranslations('Home');

  return (
    <main className="flex grow flex-col">
      <HomeHeroSection />
      <DoorsSection />
      <PricingTeaserSection />
      <StorySection />

      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <FaqList
          items={[
            { question: t('faq_cost_question'), answer: t('faq_cost_answer') },
            { question: t('faq_own_question'), answer: t('faq_own_answer') },
            { question: t('faq_cheap_question'), answer: t('faq_cheap_answer') },
            { question: t('faq_timeline_question'), answer: t('faq_timeline_answer') },
          ]}
          title={t('faq_title')}
        />

        <AskForAQuote area="general" className="mx-auto mt-20 mb-20 max-w-3xl scroll-mt-24" />
      </div>
    </main>
  );
}
