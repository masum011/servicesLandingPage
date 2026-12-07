import {lazy, Suspense, useEffect, useState} from 'react';
import {
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {developerProfile, heroMetrics} from '../data/portfolioData';
import {HighlightText} from './HighlightText';
import {HeroSectionSkeleton} from './skeletons/SectionSkeletons';

const ResumeModal = lazy(() => import('./ResumeModal').then(({ResumeModal}) => ({default: ResumeModal})));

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
  // Keep the modal mounted after the first open so its exit animation can finish.
  const [resumeOpen, setResumeOpen] = useState<boolean>();
  const [capIndex, setCapIndex] = useState(0);
  const [capPaused, setCapPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (capPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setCapIndex((prev) => (prev + 1) % rollingCapabilities.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [capPaused, prefersReducedMotion]);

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
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={false}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col items-start lg:col-span-6"
          >
            <p className="text-sm font-medium text-bone/80">
              <span>{developerProfile.name}</span>
              <span className="mx-2 text-acid" aria-hidden="true">
                ·
              </span>
              <span>3 Years Experience</span>
              <span className="mx-2 text-acid" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onMouseEnter={() => setCapPaused(true)}
                onMouseLeave={() => setCapPaused(false)}
                onClick={() => setCapIndex((prev) => (prev + 1) % rollingCapabilities.length)}
                className="inline-flex cursor-pointer items-center overflow-hidden font-semibold text-acid align-bottom"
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

            <h1 className="mt-4 text-[clamp(2.25rem,3.9vw,3.4rem)] font-bold leading-[1.12] tracking-tight text-bone [text-wrap:balance]">
              <HighlightText variant="marker">Software Developer</HighlightText> and{' '}
              <HighlightText variant="accent">Technical Support</HighlightText> in Chanchal
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-bone/80 sm:text-[17px]">
              I build websites, web apps, and mobile apps for businesses in Malda and remote clients. I also provide doorstep IT support in Chanchal and remote help with software and website issues.
            </p>

            <a href="#local-services" className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-acid px-4 text-sm font-semibold text-ink hover:bg-acid-soft">
              Explore Local Services
            </a>
            <div className="mt-7 flex flex-wrap items-center gap-3" aria-label="Direct contact and profiles">
              <a
                href={developerProfile.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Chat"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-bone/10 bg-clay-surface px-3.5 text-xs font-medium text-bone/85 transition-colors duration-150 hover:border-acid hover:text-acid"
              >
                <MessageCircle className="h-4 w-4 text-acid" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={`mailto:${developerProfile.email}`}
                aria-label={`Email ${developerProfile.name}`}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-bone/10 bg-clay-surface px-3.5 text-xs font-medium text-bone/85 transition-colors duration-150 hover:border-acid hover:text-acid"
              >
                <Mail className="h-4 w-4 text-acid" aria-hidden="true" />
                Email
              </a>
              <a
                href={developerProfile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-bone/10 bg-clay-surface text-acid transition-colors duration-150 hover:border-acid hover:text-bone"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={developerProfile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-bone/10 bg-clay-surface text-acid transition-colors duration-150 hover:border-acid hover:text-bone"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-bone/10 bg-clay-surface px-3 text-xs font-medium text-bone/80 transition-colors duration-150 hover:border-acid hover:text-acid cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5 text-acid" aria-hidden="true" />
                CV
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl border border-acid/35 bg-gradient-to-br from-clay-surface to-clay-deep shadow-2xl">
              <div className="flex items-center justify-between border-b border-acid/20 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#EF4444]" />
                  <span className="h-3 w-3 rounded-full bg-[#F59E0B]" />
                  <span className="h-3 w-3 rounded-full bg-acid" />
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex h-7 items-center gap-1.5 rounded-md border border-bone/10 bg-clay-raised px-2.5 font-mono text-[11px] font-medium text-bone/80 transition-colors hover:border-acid hover:text-acid cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3 w-3 text-acid" aria-hidden="true" />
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
                <pre className="whitespace-pre text-bone">
                  <code>
                    <span className="text-acid">const</span>{' '}
                    <span className="text-bone">webService</span>{' '}
                    <span className="text-acid">=</span>{' '}
                    <span className="text-bone/60">{'{'}</span>
                    {'\n'}
                    {'  '}
                    <span className="text-bone">developer:</span>{' '}
                    <span className="text-bone/60">&apos;</span>
                    <span className="text-acid">{developerProfile.name}</span>
                    <span className="text-bone/60">&apos;,</span>
                    {'\n'}
                    {'  '}
                    <span className="text-bone">experience:</span>{' '}
                    <span className="text-bone/60">&apos;</span>
                    <span className="text-acid">3 Years Full-Stack</span>
                    <span className="text-bone/60">&apos;,</span>
                    {'\n'}
                    {'  '}
                    <span className="text-bone">stack: [</span>
                    {serviceStackSkills.map((skill, idx) => (
                      <span key={skill}>
                        <span className="text-bone/60">&apos;</span>
                        <span className="text-acid">{skill}</span>
                        <span className="text-bone/60">&apos;</span>
                        {idx < serviceStackSkills.length - 1 && (
                          <span className="text-bone/60">, </span>
                        )}
                        {idx === 3 && '\n          '}
                      </span>
                    ))}
                    <span className="text-bone">],</span>
                    {'\n'}
                    {'  '}
                    <span className="text-bone">endToEnd: {'{'}</span>
                    {'\n'}
                    {'    '}
                    <span className="text-bone">uiux:</span>{' '}
                    <span className="text-acid">true</span>
                    <span className="text-bone/60">,</span>{' '}
                    <span className="text-bone">backendApis:</span>{' '}
                    <span className="text-acid">true</span>
                    <span className="text-bone/60">,</span>
                    {'\n'}
                    {'    '}
                    <span className="text-bone">database:</span>{' '}
                    <span className="text-acid">true</span>
                    <span className="text-bone/60">,</span>{' '}
                    <span className="text-bone">technicalSeo:</span>{' '}
                    <span className="text-acid">true</span>
                    <span className="text-bone/60">,</span>
                    {'\n'}
                    {'    '}
                    <span className="text-bone">vpsDeployment:</span>{' '}
                    <span className="text-acid">true</span>
                    {'\n'}
                    {'  '}
                    <span className="text-bone">{'}'},</span>
                    {'\n'}
                    {'  '}
                    <span className="text-acid">deliver:</span>{' '}
                    <span className="text-acid">() =&gt;</span>{' '}
                    <span className="text-bone/60">&apos;</span>
                    <span className="text-bone">Idea → Live Production</span>
                    <span className="text-bone/60">&apos;</span>
                    {'\n'}
                    <span className="text-bone/60">{'};'}</span>
                  </code>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
          className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-bone/10 bg-clay-surface p-6 sm:grid-cols-4"
        >
          {heroMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`flex flex-col gap-1 ${
                idx !== 0 ? 'sm:border-l sm:border-bone/10 sm:pl-6' : ''
              }`}
            >
              <span className="font-display text-2xl font-bold text-acid tabular-nums sm:text-3xl">
                {metric.value}
              </span>
              <span className="text-xs font-medium text-bone/75 sm:text-sm">{metric.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {resumeOpen !== undefined && (
        <Suspense fallback={null}>
          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </Suspense>
      )}
    </section>
  );
}
