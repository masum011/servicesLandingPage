import {ArrowUpRight} from 'lucide-react';
import workspaceImage from './assets/images/hero_developer_workspace_1795268345260.jpg';
import {MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {ProcessSection} from './components/ProcessSection';
import {ProjectsSection} from './components/ProjectsSection';
import {TechStackSection} from './components/TechStackSection';
import {ExperienceSection} from './components/ExperienceSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {LocalFaqSection} from './components/LocalServicesSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-foreground">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <div className="content-shell pb-14 lg:pb-20">
            <aside className="relative isolate overflow-hidden rounded-lg bg-accent px-6 py-14 text-center text-on-accent sm:py-18">
              <img src={workspaceImage} alt="" width={1200} height={896} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30 grayscale" />
              <p className="text-2xl tracking-tight sm:text-3xl">Have a project in mind?</p>
              <a href="#contact" className="mt-4 inline-flex min-h-10 items-center gap-1 rounded-md brand-button px-4 text-sm">
                Get in touch <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </aside>
          </div>
          <div className="bg-surface">
            <ProjectsSection />
          </div>
          <ProcessSection />
          <div className="bg-surface">
            <TechStackSection />
          </div>
          <LocalFaqSection />
          <div className="bg-surface">
            <ContactSection />
          </div>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
