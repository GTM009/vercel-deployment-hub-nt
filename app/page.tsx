import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { SavingsSection } from "@/components/savings-section";
import { AvailabilitySection } from "@/components/availability-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <HowItWorksSection />
      <SavingsSection />
      <AvailabilitySection />
      <CTASection />
      <Footer />
    </main>
  );
}
