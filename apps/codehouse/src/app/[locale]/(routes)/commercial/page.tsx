import { AskForAQuote } from '../consumer/(sections)/ask-for-a-quote';
import { BusinessExamplesSection } from './(sections)/business-examples-section';
import { BusinessFaqSection } from './(sections)/business-faq-section';
import { BusinessHeroSection } from './(sections)/business-hero-section';
import { BusinessScaleSection } from './(sections)/business-scale-section';
import { BusinessTrustSection } from './(sections)/business-trust-section';

export default function Page() {
  return (
    <main className="grow">
      <BusinessHeroSection />
      <BusinessExamplesSection />
      <BusinessScaleSection />
      <BusinessTrustSection />
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <BusinessFaqSection className="py-14 sm:py-20" />
        <AskForAQuote area="commercial" className="mx-auto mb-20 max-w-3xl" />
      </div>
    </main>
  );
}
