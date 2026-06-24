import { Hero } from "@/components/sections/Hero";
import { AudienceSection } from "@/components/sections/AudienceSection";
import { ProductSection } from "@/components/sections/ProductSection";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
import { PricingPreview } from "@/components/sections/PricingPreview";
import { StatsSection } from "@/components/sections/StatsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AudienceSection />
      <ProductSection />
      <EcosystemSection />
      <PricingPreview />
      <StatsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
