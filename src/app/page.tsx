import { IntroAnimation } from "@/components/IntroAnimation";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustedBrandsSection } from "@/components/home/TrustedBrandsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { WhyAndMetricsSection } from "@/components/home/WhyAndMetricsSection";
import { ProcessAndComparisonSection } from "@/components/home/ProcessAndComparisonSection";
import { TeamSection } from "@/components/home/TeamSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { InsightsSection } from "@/components/home/InsightsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <IntroAnimation />
      <HeroSection />
      <TrustedBrandsSection />
      <ServicesSection />
      <IndustriesSection />
      <CaseStudiesSection />
      <WhyAndMetricsSection />
      <ProcessAndComparisonSection />
      <TeamSection />
      <TestimonialsSection />
      <InsightsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
