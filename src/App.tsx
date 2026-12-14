import {ArrowUpRight} from 'lucide-react';
import {useEffect, useState} from 'react';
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
import {getSectionId, sectionRoutes} from './sectionRoutes';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>();

  useEffect(() => {
    const scrollToSection = (id: string, behavior: ScrollBehavior = 'auto') => {
      document.getElementById(id)?.scrollIntoView({behavior});
    };

    const syncLocation = (scrollHome: boolean) => {
      const {hash, pathname, search} = window.location;
      if (hash) {
        const legacyRoute = Object.entries(sectionRoutes).find(([, id]) => hash === `#${id}`);
        if (legacyRoute) {
          const [path, id] = legacyRoute;
          window.history.replaceState(window.history.state, '', path + search);
          setActiveSection(id);
          scrollToSection(id, 'instant');
        }
        return;
      }
      const id = getSectionId(pathname);
      setActiveSection(id);
      if (id && (id !== 'top' || scrollHome)) scrollToSection(id, 'instant');
    };

    const navigate = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      const path = link?.getAttribute('href');
      if (!path || link?.hasAttribute('target') || link?.hasAttribute('download')) return;
      const id = getSectionId(path);
      if (!id) return;
      event.preventDefault();
      const nextUrl = path + window.location.search;
      if (nextUrl !== window.location.pathname + window.location.search + window.location.hash) {
        window.history.pushState(null, '', nextUrl);
      }
      setActiveSection(id);
      scrollToSection(id);
    };

    const restoreSection = () => syncLocation(true);
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
    const updateActiveSection = () => {
      const readingLine = Math.max(96, window.innerHeight / 3);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      let current: string | undefined;
      for (const section of sections) {
        if (!atBottom && section.getBoundingClientRect().top > readingLine) break;
        current = section.id;
      }
      setActiveSection(current);
    };

    syncLocation(false);
    updateActiveSection();
    const observer = new ResizeObserver(updateActiveSection);
    sections.forEach(section => observer.observe(section));
    window.addEventListener('scroll', updateActiveSection, {passive: true});
    window.addEventListener('resize', updateActiveSection);
    document.addEventListener('click', navigate);
    window.addEventListener('popstate', restoreSection);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      document.removeEventListener('click', navigate);
      window.removeEventListener('popstate', restoreSection);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-foreground">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
          Skip to content
        </a>
        <Navbar activeSection={activeSection} />
        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <div className="content-shell pb-14 lg:pb-20">
            <aside className="relative isolate overflow-hidden rounded-lg bg-accent px-6 py-14 text-center text-on-accent sm:py-18">
              <img src={workspaceImage} alt="" width={1200} height={896} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30 grayscale" />
              <p className="text-2xl tracking-tight sm:text-3xl">Have a project in mind?</p>
              <a href="/contact" className="mt-4 inline-flex min-h-10 items-center gap-1 rounded-md brand-button px-4 text-sm">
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
