import {useEffect, useState} from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {developerProfile, heroMetrics} from '../data/portfolioData';
import {HighlightText} from './HighlightText';
import {ResumeModal} from './ResumeModal';
import {HeroSectionSkeleton} from './skeletons/SectionSkeletons';

const rollingCapabilities = [
  'SaaS Platforms',
  'Business Websites',
  'Admin Dashboards',
  'Custom Web Apps',
] as const;

const serviceStackSkills = [
  'React.js',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'Linux & Nginx',
];

const serviceCodeSnippet = `const webService = {
  developer: '${developerProfile.name}',
  experience: '3 Years Full-Stack',
  stack: [${serviceStackSkills.map((s) => `'${s}'`).join(', ')}],
  endToEnd: {
    uiux: true,
    backendApis: true,
    database: true,
    technicalSeo: true,
    vpsDeployment: true,
  },
  readyToShip: function() {
    return this.endToEnd.uiux && this.endToEnd.vpsDeployment;
  }
};`;

interface HeroSectionProps {
  isLoading?: boolean;
}

export function HeroSection({isLoading = false}: HeroSectionProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [capIndex, setCapIndex] = useState(0);
  const [capPaused, setCapPaused] = useState(false);

  useEffect(() => {
    if (capPaused) return;
    const timer = window.setInterval(() => {
      setCapIndex((prev) => (prev + 1) % rollingCapabilities.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [capPaused]);

  const scrollTo = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(serviceCodeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  if (isLoading) {
    return <HeroSectionSkeleton />;
  }

  const currentCapability = rollingCapabilities[capIndex];

  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(255, 122, 47, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 122, 47, 0.045) 1px, transparent 1px)',
        backgroundSize: '56px 56px',
      }}
    >
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col items-start lg:col-span-6"
          >
            <p className="text-sm font-medium text-white/80">
              <span>{developerProfile.name}</span>
              <span className="mx-2 text-[#FF7A2F]" aria-hidden="true">
                ·
              </span>
              <span>3 Years Experience</span>
              <span className="mx-2 text-[#FF7A2F]" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onMouseEnter={() => setCapPaused(true)}
                onMouseLeave={() => setCapPaused(false)}
                onClick={() => setCapIndex((prev) => (prev + 1) % rollingCapabilities.length)}
                className="inline-flex cursor-pointer items-center overflow-hidden font-semibold text-[#FF7A2F] align-bottom"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={currentCapability}
                    initial={{y: '65%', opacity: 0}}
                    animate={{y: '0%', opacity: 1}}
                    exit={{y: '-65%', opacity: 0}}
                    transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                    className="inline-block whitespace-nowrap"
                  >
                    {currentCapability}
                  </motion.span>
                </AnimatePresence>
              </button>
            </p>

            <h1 className="mt-4 text-[clamp(2.25rem,3.9vw,3.4rem)] font-bold leading-[1.12] tracking-tight text-white [text-wrap:balance]">
              From{' '}
              <HighlightText variant="marker">Idea to Production</HighlightText> — I Build{' '}
              <HighlightText variant="accent">Complete Web Applications</HighlightText>.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]">
              I help startups, businesses, and individuals build modern, scalable, SEO-friendly web applications with intuitive UI, reliable backend systems, optimized databases, and production-ready deployment.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-[#C2410C] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#EA580C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="inline-flex h-12 items-center gap-2.5 rounded-lg border border-white/20 bg-[#14100E] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#FF7A2F] hover:text-[#FF7A2F] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A2F]"
              >
                View My Work
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3" aria-label="Direct contact and profiles">
              <a
                href={developerProfile.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Chat"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-[#14100E] px-3.5 text-xs font-medium text-white/85 transition-colors duration-150 hover:border-[#FF7A2F] hover:text-[#FF7A2F]"
              >
                <MessageCircle className="h-4 w-4 text-[#FF7A2F]" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={`mailto:${developerProfile.email}`}
                aria-label="Email Masum Reza"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-[#14100E] px-3.5 text-xs font-medium text-white/85 transition-colors duration-150 hover:border-[#FF7A2F] hover:text-[#FF7A2F]"
              >
                <Mail className="h-4 w-4 text-[#FF7A2F]" aria-hidden="true" />
                Email
              </a>
              <a
                href={developerProfile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#14100E] text-[#FF7A2F] transition-colors duration-150 hover:border-[#FF7A2F] hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={developerProfile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#14100E] text-[#FF7A2F] transition-colors duration-150 hover:border-[#FF7A2F] hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/10 bg-[#14100E] px-3 text-xs font-medium text-white/80 transition-colors duration-150 hover:border-[#FF7A2F] hover:text-[#FF7A2F] cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5 text-[#FF7A2F]" aria-hidden="true" />
                CV
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl border border-[#EA580C]/35 bg-gradient-to-br from-[#140F0C] to-[#0D0A08] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#EA580C]/20 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#EF4444]" />
                  <span className="h-3 w-3 rounded-full bg-[#F59E0B]" />
                  <span className="h-3 w-3 rounded-full bg-[#FDBA74]" />
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex h-7 items-center gap-1.5 rounded-md border border-white/10 bg-[#1B1410] px-2.5 font-mono text-[11px] font-medium text-white/80 transition-colors hover:border-[#FF7A2F] hover:text-[#FF7A2F] cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3 w-3 text-[#FF7A2F]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      service.ts
                    </>
                  )}
                </button>
              </div>

              <div className="overflow-x-auto px-5 py-6 font-mono text-[12.5px] leading-relaxed sm:px-7 sm:py-7 sm:text-[13.5px]">
                <pre className="whitespace-pre text-white">
                  <code>
                    <span className="text-[#FF7A2F]">const</span>{' '}
                    <span className="text-white">webService</span>{' '}
                    <span className="text-[#FF7A2F]">=</span>{' '}
                    <span className="text-white/60">{'{'}</span>
                    {'\n'}
                    {'  '}
                    <span className="text-white">developer:</span>{' '}
                    <span className="text-white/60">&apos;</span>
                    <span className="text-[#FDBA74]">{developerProfile.name}</span>
                    <span className="text-white/60">&apos;,</span>
                    {'\n'}
                    {'  '}
                    <span className="text-white">experience:</span>{' '}
                    <span className="text-white/60">&apos;</span>
                    <span className="text-[#FDBA74]">3 Years Full-Stack</span>
                    <span className="text-white/60">&apos;,</span>
                    {'\n'}
                    {'  '}
                    <span className="text-white">stack: [</span>
                    {serviceStackSkills.map((skill, idx) => (
                      <span key={skill}>
                        <span className="text-white/60">&apos;</span>
                        <span className="text-[#FDBA74]">{skill}</span>
                        <span className="text-white/60">&apos;</span>
                        {idx < serviceStackSkills.length - 1 && (
                          <span className="text-white/60">, </span>
                        )}
                        {idx === 3 && '\n          '}
                      </span>
                    ))}
                    <span className="text-white">],</span>
                    {'\n'}
                    {'  '}
                    <span className="text-white">endToEnd: {'{'}</span>
                    {'\n'}
                    {'    '}
                    <span className="text-white">uiux:</span>{' '}
                    <span className="text-[#FF7A2F]">true</span>
                    <span className="text-white/60">,</span>{' '}
                    <span className="text-white">backendApis:</span>{' '}
                    <span className="text-[#FF7A2F]">true</span>
                    <span className="text-white/60">,</span>
                    {'\n'}
                    {'    '}
                    <span className="text-white">database:</span>{' '}
                    <span className="text-[#FF7A2F]">true</span>
                    <span className="text-white/60">,</span>{' '}
                    <span className="text-white">technicalSeo:</span>{' '}
                    <span className="text-[#FF7A2F]">true</span>
                    <span className="text-white/60">,</span>
                    {'\n'}
                    {'    '}
                    <span className="text-white">vpsDeployment:</span>{' '}
                    <span className="text-[#FF7A2F]">true</span>
                    {'\n'}
                    {'  '}
                    <span className="text-white">{'}'},</span>
                    {'\n'}
                    {'  '}
                    <span className="text-[#FF8A47]">deliver:</span>{' '}
                    <span className="text-[#FF7A2F]">() =&gt;</span>{' '}
                    <span className="text-white/60">&apos;</span>
                    <span className="text-white">Idea → Live Production</span>
                    <span className="text-white/60">&apos;</span>
                    {'\n'}
                    <span className="text-white/60">{'};'}</span>
                  </code>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
          className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-[#14100E] p-6 sm:grid-cols-4"
        >
          {heroMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`flex flex-col gap-1 ${
                idx !== 0 ? 'sm:border-l sm:border-white/10 sm:pl-6' : ''
              }`}
            >
              <span className="font-display text-2xl font-bold text-[#FF7A2F] tabular-nums sm:text-3xl">
                {metric.value}
              </span>
              <span className="text-xs font-medium text-white/75 sm:text-sm">{metric.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
