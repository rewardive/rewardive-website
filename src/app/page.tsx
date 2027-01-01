import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { StatsBar } from "@/components/stats-bar";
import { UseCase } from "@/components/use-case";
import { FeaturesGrid } from "@/components/features-grid";
import { HowItWorks } from "@/components/how-it-works";
import { SupportedBanks } from "@/components/supported-banks";
import { FAQSection } from "@/components/faq-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-rw-bg text-rw-text">
      <Navbar />
      <HeroSection />
      <StatsBar />
      <UseCase />
      <FeaturesGrid />
      <HowItWorks />
      <SupportedBanks />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
