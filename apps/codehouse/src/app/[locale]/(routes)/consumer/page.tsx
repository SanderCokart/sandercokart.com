import { AskForAQuote } from './(sections)/ask-for-a-quote';
import { ConsumersHeroSection } from './(sections)/consumers-hero-section';
import { ConsumersPricingSection } from './(sections)/consumers-pricing-section';
import { ConsumersTestimonialsSection } from './(sections)/consumers-testimonials-section';
import { ConsumersWhyChooseSection } from './(sections)/consumers-why-choose-section';

/**
 * Personal-websites page (v2): editorial hero, why-bespoke definition rows + FAQ,
 * dotted-leader price menu with estimator, and the quote form. No cards.
 */
export default function Page() {
  return (
    <main className="grow">
      <ConsumersHeroSection />
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <ConsumersWhyChooseSection className="mt-14" />
        <ConsumersPricingSection className="mt-20" />
        <ConsumersTestimonialsSection className="mt-16" />
        <AskForAQuote area="personal" className="mt-8 mb-20 max-w-3xl px-0" />
      </div>
    </main>
  );
}
