import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {SectionMarquee} from './components/SectionMarquee';
import {ServicesSection} from './components/ServicesSection';
import {ProcessSection} from './components/ProcessSection';
import {ProjectsSection} from './components/ProjectsSection';
import {TechStackSection} from './components/TechStackSection';
import {ExperienceSection} from './components/ExperienceSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {LocalFaqSection, LocalServicesSection} from './components/LocalServicesSection';

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState<string | undefined>(undefined);

  const handleSelectProjectType = (projectType: string) => {
    setSelectedProjectType(projectType);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-clay text-bone">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-acid focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <LocalServicesSection />
          <SectionMarquee />
          <ServicesSection onSelectProjectType={handleSelectProjectType} />
          <div className="mx-auto max-w-6xl px-6">
            <div className="h-px w-full bg-bone/10" />
          </div>
          <ProcessSection />
          <div className="mx-auto max-w-6xl px-6">
            <div className="h-px w-full bg-bone/10" />
          </div>
          <ProjectsSection />
          <div className="mx-auto max-w-6xl px-6">
            <div className="h-px w-full bg-bone/10" />
          </div>
          <TechStackSection />
          <div className="mx-auto max-w-6xl px-6">
            <div className="h-px w-full bg-bone/10" />
          </div>
          <ExperienceSection />
          <LocalFaqSection />
          <ContactSection selectedProjectType={selectedProjectType} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
