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
  const isLoading = useAsyncLoad(showCode ? 'code' : 'grid', 220, true);

  return (
    <section id="services" className="content-shell py-14 lg:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="mt-2 text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.045em] text-foreground [text-wrap:balance]">Development services</h2>
        </div>

        <div
          className="inline-flex w-fit items-center gap-1 rounded-lg border border-foreground/10 bg-surface p-1"
          role="tablist"
          aria-label="Services view mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!showCode}
            onClick={() => setShowCode(false)}
            className={`relative rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              !showCode ? 'text-on-accent' : 'text-foreground/65 hover:text-foreground'
            }`}
          >
            {!showCode && (
              <motion.span
                layoutId="services-view-pill"
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                className="absolute inset-0 rounded-md bg-accent"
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
              showCode ? 'text-on-accent' : 'text-foreground/65 hover:text-foreground'
            }`}
          >
            {showCode && (
              <motion.span
                layoutId="services-view-pill"
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                className="absolute inset-0 rounded-md bg-accent"
              />
            )}
            <span className="relative z-10">Array Code</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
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
                  className={`flex flex-col justify-between rounded-lg border p-6 transition-colors duration-150 ${
                    service.featured
                      ? 'border-accent/55 bg-surface md:col-span-2'
                      : 'border-foreground/10 bg-surface hover:border-accent/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-foreground/10 bg-raised text-accent">
                        <IconComponent className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-medium tracking-tight text-foreground">{service.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-foreground/80">
                      {service.shortDesc}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-foreground/10 pt-4 font-mono text-xs text-foreground/65">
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

      <div className="mt-16 rounded-xl bg-raised p-7 sm:p-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground">
              What do you need built?
            </h3>
          </div>
          <p className="text-xs text-foreground/65">
            Choose a project type
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {buildTypes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProjectType(item.title)}
              className="group flex flex-col justify-between rounded-xl border border-foreground/10 bg-surface p-5 text-left transition-colors duration-150 hover:border-accent/70 hover:bg-raised cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-foreground group-hover:text-accent transition-colors">
                    {item.title}
                  </h4>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-foreground/40 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-foreground/75">{item.outcome}</p>
              </div>
              <p className="mt-4 font-mono text-[11px] text-accent/90">{item.typicalStack}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
