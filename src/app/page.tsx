import { IntroAnimation } from "@/components/IntroAnimation";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustedBrandsSection } from "@/components/home/TrustedBrandsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { UgcLabSection } from "@/components/home/UgcLabSection";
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
      <AboutSection />
      <ServicesSection />
      <CaseStudiesSection />
      <UgcLabSection />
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
