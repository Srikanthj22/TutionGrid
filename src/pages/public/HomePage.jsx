import { HeroSection } from '../../components/common/HeroSection';
import { FeaturedTuitions } from '../../components/common/FeaturedTuitions';
import { HowItWorks } from '../../components/common/HowItWorks';
import { BenefitsSection } from '../../components/common/BenefitsSection';
import { FaqSection } from '../../components/common/FaqSection';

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
