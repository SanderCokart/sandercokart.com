import { AskForAQuote } from '../consumer/(sections)/ask-for-a-quote';
import { FreelanceFaqSection } from './(sections)/freelance-faq-section';
import { FreelanceHeroSection } from './(sections)/freelance-hero-section';
import { FreelanceRateSection } from './(sections)/freelance-rate-section';
import { FreelanceShowcaseSection } from './(sections)/freelance-showcase-section';
import { FreelanceSkillsSection } from './(sections)/freelance-skills-section';
import { FreelanceTechIndexSection } from './(sections)/freelance-tech-index-section';

export default function Page() {
  return (
    <main className="grow">
      <FreelanceHeroSection />
      <FreelanceSkillsSection />
      <FreelanceShowcaseSection />
      <FreelanceTechIndexSection />
      <FreelanceRateSection />
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <FreelanceFaqSection className="pb-4" />
        <AskForAQuote area="freelance" className="mx-auto mt-16 mb-20 max-w-3xl" />
      </div>
    </main>
  );
}
