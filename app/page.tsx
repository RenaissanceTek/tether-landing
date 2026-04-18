import { Hero } from '@/components/Hero';
import { WhyTether } from '@/components/WhyTether';
import { FeaturePreview } from '@/components/FeaturePreview';
import { HowItWorks } from '@/components/HowItWorks';
import { Pricing } from '@/components/Pricing';
import { Waitlist } from '@/components/Waitlist';
import { Disclaimer } from '@/components/Disclaimer';

export default function Page() {
  return (
    <>
      <Hero />
      <WhyTether />
      <FeaturePreview />
      <HowItWorks />
      <Pricing />
      <Waitlist />
      <Disclaimer />
    </>
  );
}
