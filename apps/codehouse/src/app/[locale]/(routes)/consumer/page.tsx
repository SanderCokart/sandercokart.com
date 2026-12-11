import { AskForAQuote } from './(sections)/ask-for-a-quote';
import { PersonalEstimatorSection } from './(sections)/personal-estimator-section';
import { PersonalFaqSection } from './(sections)/personal-faq-section';
import { PersonalHeroSection } from './(sections)/personal-hero-section';
import { PersonalPackagesSection } from './(sections)/personal-packages-section';
import { PersonalWhySection } from './(sections)/personal-why-section';

export default function Page() {
  return (
    <main className="grow">
      <PersonalHeroSection />
      <PersonalPackagesSection />
      <div className="border-ink/10 bg-paper-raised/60 dark:border-cream/10 border-y">
        <PersonalEstimatorSection />
      </div>
      <PersonalWhySection />
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <PersonalFaqSection />
        <AskForAQuote area="personal" className="mx-auto mt-20 mb-20 max-w-3xl" />
      </div>
    </main>
  );
}
