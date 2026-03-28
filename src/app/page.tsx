import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { TrustLogos } from "@/components/TrustLogos";
import { DataStats } from "@/components/DataStats";
import { ControlVisibility } from "@/components/ControlVisibility";
import { Testimonials } from "@/components/Testimonials";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <TrustLogos />
        <DataStats />
        <ControlVisibility />
        <Testimonials />
        <TrustLogos variant="extended" />
        <Testimonials variant="alt" />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
