import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollProgressBar } from './components/motion/MotionPrimitives';
import { HeroSection } from './components/sections/HeroSection';
import { ClimateCrisisSection } from './components/sections/ClimateCrisisSection';
import { GilgitBaltistanSection } from './components/sections/GilgitBaltistanSection';
import { HumanImpactsSection } from './components/sections/HumanImpactsSection';
import { SolutionsSection } from './components/sections/SolutionsSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { CommunityVoicesSection } from './components/sections/CommunityVoicesSection';
import { ImpactCTASection } from './components/sections/ImpactCTASection';
import { EmailCTASection } from './components/sections/EmailCTASection';
import { FAQSection } from './components/sections/FAQSection';

export function App() {
  return (
    <div className="min-h-screen bg-[#071D2B] text-[#F7FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#E89B43] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#071D2B]"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <ClimateCrisisSection />
        <GilgitBaltistanSection />
        <HumanImpactsSection />
        <SolutionsSection />
        <HowItWorksSection />
        <CommunityVoicesSection />
        <ImpactCTASection />
        <EmailCTASection />
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
