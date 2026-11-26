import {useState} from 'react';
import {
  ArrowRight,
  Code2,
  Database,
  Globe,
  Layers,
  Layout,
  Plug,
  Search,
  Server,
  Wrench,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {buildTypes, services, type ServiceItem} from '../data/portfolioData';
import {useAsyncLoad} from '../hooks/useAsyncLoad';
import {CodeArrayViewer} from './CodeArrayViewer';
import {HighlightText} from './HighlightText';
import {CodeArraySkeleton, ServiceCardSkeleton} from './skeletons/SectionSkeletons';

interface ServicesSectionProps {
  onSelectProjectType: (projectType: string) => void;
}

const serviceIcons: Record<string, typeof Layers> = {
  'srv-fullstack': Layers,
  'srv-frontend': Code2,
  'srv-backend': Server,
  'srv-database': Database,
  'srv-seo': Search,
  'srv-uiux': Layout,
  'srv-api': Plug,
  'srv-vps': Globe,
  'srv-maintenance': Wrench,
};

export function ServicesSection({onSelectProjectType}: ServicesSectionProps) {
  const [showCode, setShowCode] = useState(false);
  const isLoading = useAsyncLoad(showCode ? 'code' : 'grid', 220);

  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#FF7A2F]">01. Web Development Services</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Complete{' '}
            <HighlightText variant="marker">end-to-end</HighlightText>{' '}
            engineering for growing teams
          </h2>
          <p className="mt-3 text-base text-white/75">
            One independent engineer handling UI, backend APIs, database architecture, technical SEO, and live Linux VPS deployment.
          </p>
        </div>

        <div
          className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/10 bg-[#14100E] p-1"
          role="tablist"
          aria-label="Services view mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!showCode}
            onClick={() => setShowCode(false)}
            className={`relative rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              !showCode ? 'text-white' : 'text-white/65 hover:text-white'
            }`}
          >
            {!showCode && (
              <motion.span
                layoutId="services-view-pill"
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                className="absolute inset-0 rounded-md bg-[#C2410C]"
              />
            )}
            <span className="relative z-10">Service Grid</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={showCode}
            onClick={() => setShowCode(true)}
            className={`relative rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              showCode ? 'text-white' : 'text-white/65 hover:text-white'
            }`}
          >
            {showCode && (
              <motion.span
                layoutId="services-view-pill"
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                className="absolute inset-0 rounded-md bg-[#C2410C]"
              />
            )}
            <span className="relative z-10">Array Code</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key={`services-skeleton-${showCode ? 'code' : 'grid'}`}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.15}}
            className="mt-10"
          >
            {showCode ? (
              <CodeArraySkeleton rows={14} />
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <ServiceCardSkeleton key={service.id} featured={service.featured} />
                ))}
              </div>
            )}
          </motion.div>
        ) : !showCode ? (
          <motion.div
            key="services-grid"
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service: ServiceItem) => {
              const IconComponent = serviceIcons[service.id] ?? Code2;
              return (
                <article
                  key={service.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-150 ${
                    service.featured
                      ? 'border-[#EA580C]/55 bg-[#19120E] md:col-span-2'
                      : 'border-white/10 bg-[#14100E] hover:border-[#EA580C]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1E1612] text-[#FF7A2F]">
                        <IconComponent className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#FF7A2F] tabular-nums">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-white">{service.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                      {service.shortDesc}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-white/10 pt-4 font-mono text-xs text-white/65">
                    {service.deliverables.join(' · ')}
                  </p>
                </article>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="services-code"
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="mt-10"
          >
            <CodeArrayViewer
              variableName="services"
              typeName="ServiceItem"
              fileName="src/data/services.ts"
              items={services}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-16 rounded-2xl border border-white/10 bg-[#120E0C] p-7 sm:p-9">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#FF7A2F]">What I Can Build</p>
            <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white">
              Solutions tailored to your business model
            </h3>
          </div>
          <p className="text-xs text-white/65">
            Select any project type to pre-fill your inquiry
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {buildTypes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProjectType(item.title)}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#17120F] p-5 text-left transition-colors duration-150 hover:border-[#EA580C]/70 hover:bg-[#1E1612] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A2F]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-white group-hover:text-[#FF7A2F] transition-colors">
                    {item.title}
                  </h4>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-white/40 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#FF7A2F]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/75">{item.outcome}</p>
              </div>
              <p className="mt-4 font-mono text-[11px] text-[#FDBA74]/90">{item.typicalStack}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
