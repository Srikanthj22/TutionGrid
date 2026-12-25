import { HeroSection } from '../components/home/HeroSection';
import { FeaturedTuitions } from '../components/home/FeaturedTuitions';
import { HowItWorks } from '../components/home/HowItWorks';
import { BenefitsSection } from '../components/home/BenefitsSection';
import { FaqSection } from '../components/home/FaqSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedTuitions />
      <HowItWorks />
      <BenefitsSection />
      <FaqSection />
    </main>
  );
}
