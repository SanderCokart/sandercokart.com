import { FinalCta } from './(components)/redesign/final-cta';
import { Hero } from './(components)/redesign/hero';
import { HowItWorks } from './(components)/redesign/how-it-works';
import { Pricing } from './(components)/redesign/pricing';
import { Services } from './(components)/redesign/services';
import { WhyNeighbour } from './(components)/redesign/why-neighbour';

/**
 * Redesigned home page ("best redesign ever" branch): neighbourly hero with
 * generous portfolio pricing, four service cards, three-step process,
 * transparent personal-website pricing, the neighbourly difference, and a
 * final call to action. All copy stays in EN/NL via next-intl.
 */
export default function LandingPage() {
  return (
    <main className="flex grow flex-col">
      <Hero />
      <Services />
      <HowItWorks />
      <Pricing />
      <WhyNeighbour />
      <FinalCta />
    </main>
  );
}
