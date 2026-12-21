import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import ImpactSection from "./components/sections/ImpactSection";
import CasebookSection from "./components/sections/CasebookSection";
import ServicesSection from "./components/sections/ServicesSection";
import WorksSection from "./components/sections/WorksSection";
import ExplorationsSection from "./components/sections/ExplorationsSection";
import ProcessSection from "./components/sections/ProcessSection";
import SkillsSection from "./components/sections/SkillsSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import ContactSection from "./components/sections/ContactSection";
import PillNav from "./components/layout/PillNav";

export default function App() {
  return (
    <div className="bg-night" style={{ overflowX: "clip" }}>
      <PillNav />
      <main>
        <HeroSection />
        <AboutSection />
        <ImpactSection />
        <WorksSection />
        <CasebookSection />
        <ServicesSection />
        <ExplorationsSection />
        <ProcessSection />
        <SkillsSection />
        <TestimonialsSection />
      </main>
      <ContactSection />
    </div>
  );
}
