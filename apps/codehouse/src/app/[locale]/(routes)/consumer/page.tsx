import { AskForAQuote } from './(sections)/ask-for-a-quote';
import { ConsumersHeroSection } from './(sections)/consumers-hero-section';
import { ConsumersPricingSection } from './(sections)/consumers-pricing-section';
import { ConsumersTestimonialsSection } from './(sections)/consumers-testimonials-section';
import { ConsumersWhyChooseSection } from './(sections)/consumers-why-choose-section';

/**
 * Redesigned personal-websites page: friendly hero, why-custom reasons + FAQ,
 * generous portfolio pricing (packages + estimator), and the quote form.
 */
export default function Page() {
  return (
    <main className="grow">
      <ConsumersHeroSection />
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <ConsumersWhyChooseSection className="mx-auto mt-16 max-w-5xl" />
        <ConsumersPricingSection className="mx-auto mt-20 max-w-6xl" />
        <ConsumersTestimonialsSection className="mx-auto mt-16 max-w-5xl" />
        <AskForAQuote area="personal" className="mx-auto mt-16 mb-20 max-w-3xl" />
      </div>
    </main>
  );
}
