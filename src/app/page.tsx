import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import EngineeringPrinciplesSection from '@/components/sections/EngineeringPrinciplesSection';
import HowIWorkSection from '@/components/sections/HowIWorkSection';
import ProjectSection from '@/components/sections/ProjectSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/layout/Footer';
import FullPageSceneBackground from '@/components/3d/FullPageSceneBackground';
import { HeroScrollStage, SectionScrollStage } from '@/components/ui/SectionScrollStage';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#081426] text-[#f1f5fa] flex flex-col selection:bg-[#6ea8fe] selection:text-[#081426] relative">
      {/* Persistent Unified Deep Midnight Navy Atmospheric Background */}
      <FullPageSceneBackground />

      {/* Fixed / Sticky Navigation */}
      <Navbar />

      {/* Main Single Page Content with Scroll-Linked Section Transitions */}
      <main className="flex-1 w-full flex flex-col relative z-10">
        {/* Section 1: Hero with cinematic depth recede on scroll */}
        <HeroScrollStage>
          <HeroSection />
        </HeroScrollStage>

        {/* Section 2: About — layered midnight-sapphire curtain rising smoothly over Hero */}
        <SectionScrollStage variant="curtain" tone="elevated">
          <AboutSection />
        </SectionScrollStage>

        {/* Section 3: Engineering Principles */}
        <SectionScrollStage variant="flow" tone="base">
          <EngineeringPrinciplesSection />
        </SectionScrollStage>

        {/* Section 4: How I Work */}
        <SectionScrollStage variant="flow" tone="elevated">
          <HowIWorkSection />
        </SectionScrollStage>

        {/* Section 5: Project */}
        <SectionScrollStage variant="flow" tone="base">
          <ProjectSection />
        </SectionScrollStage>

        {/* Section 6: Contact */}
        <SectionScrollStage variant="flow" tone="elevated">
          <ContactSection />
        </SectionScrollStage>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
