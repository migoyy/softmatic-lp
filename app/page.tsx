import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { FeatureHighlights } from "@/components/FeatureHighlights";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

/**
 * SoftMatic landing page (dark theme only).
 */
export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-ink-900">
      <Navbar />
      <Hero />
      <ServicesSection />
      <WhyChooseUs />
      <FeatureHighlights />
      <CTASection />
      <Footer />
    </main>
  );
}
