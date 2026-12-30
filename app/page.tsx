import { BentoSection } from "@/components/home/BentoSection";
import { ContactSection } from "@/components/home/ContactSection";
import { ExpertiseSection } from "@/components/home/ExpertiseSection";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ProofRadarSection } from "@/components/home/ProofRadarSection";
import { ResumeSection } from "@/components/home/ResumeSection";
import { SelectedWorkSection } from "@/components/home/SelectedWorkSection";
import { TechMarquee } from "@/components/home/TechMarquee";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TechMarquee />
        <SelectedWorkSection />
        <ExpertiseSection />
        <BentoSection />
        <ProofRadarSection />
        <ResumeSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
