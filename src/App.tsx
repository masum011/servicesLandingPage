import {useEffect, useState} from 'react';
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

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState<string | undefined>(undefined);

  useEffect(() => {
    const currentUrl = `${window.location.origin}${window.location.pathname}`;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = currentUrl;
    }
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.content = currentUrl;
    }
  }, []);

  const handleSelectProjectType = (projectType: string) => {
    setSelectedProjectType(projectType);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0807] text-white">
        <Navbar />
        <main>
          <HeroSection />
          <SectionMarquee />
          <ServicesSection onSelectProjectType={handleSelectProjectType} />
          <div className="mx-auto max-w-6xl px-6">
            <div className="h-px w-full bg-white/10" />
          </div>
          <ProcessSection />
          <div className="mx-auto max-w-6xl px-6">
            <div className="h-px w-full bg-white/10" />
          </div>
          <ProjectsSection />
          <div className="mx-auto max-w-6xl px-6">
            <div className="h-px w-full bg-white/10" />
          </div>
          <TechStackSection />
          <div className="mx-auto max-w-6xl px-6">
            <div className="h-px w-full bg-white/10" />
          </div>
          <ExperienceSection />
          <ContactSection selectedProjectType={selectedProjectType} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
