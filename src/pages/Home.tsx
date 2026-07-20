import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SmoothScrollProvider } from '../components/motion/SmoothScrollProvider';
import { CursorLight } from '../components/motion/CursorLight';
import { SectionProgressNav } from '../components/motion/SectionProgressNav';
import { HeroSection } from '../components/sections/HeroSection';
import { IdentitySection } from '../components/sections/IdentitySection';
import { ProblemSection } from '../components/sections/ProblemSection';
import { MissionVisionSection } from '../components/sections/MissionVisionSection';
import { PhilosophySection } from '../components/sections/PhilosophySection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { TechnologiesSection } from '../components/sections/TechnologiesSection';
import { PromiseSection } from '../components/sections/PromiseSection';
import { ContactSection } from '../components/sections/ContactSection';

export default function Home() {
  return (
    <SmoothScrollProvider>
      <div className="relative">
        <CursorLight />
        <Navbar />
        <SectionProgressNav />
        <main>
          <HeroSection />
          <IdentitySection />
          <ProblemSection />
          <MissionVisionSection />
          <PhilosophySection />
          <ServicesSection />
          <TechnologiesSection />
          <PromiseSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
