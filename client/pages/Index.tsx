import { Navbar } from "@/components/Navbar";
import { NewHeroSection } from "@/components/NewHeroSection";
import { TrustBar } from "@/components/TrustBar";
import { ProblemSolution } from "@/components/ProblemSolution";
import { HowItWorksAdvanced } from "@/components/HowItWorksAdvanced";
import { InteractiveDemo } from "@/components/InteractiveDemo";
import { SocialProof } from "@/components/SocialProof";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { TechStack } from "@/components/TechStack";
import { PricingSection } from "@/components/PricingSection";
import { FinalCTA } from "@/components/FinalCTA";
import { FooterAdvanced } from "@/components/FooterAdvanced";

export default function Index() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />
      <NewHeroSection />
      <TrustBar />
      <ProblemSolution />
      <HowItWorksAdvanced />
      <InteractiveDemo />
      <SocialProof />
      <FeatureShowcase />
      <TechStack />
      <PricingSection />
      <FinalCTA />
      <FooterAdvanced />
    </div>
  );
}
