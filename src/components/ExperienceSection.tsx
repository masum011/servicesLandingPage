import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {experiences, type ExperienceItem} from '../data/portfolioData';
import {useAsyncLoad} from '../hooks/useAsyncLoad';
import {CodeArrayViewer} from './CodeArrayViewer';
import {CodeArraySkeleton, ExperienceCardSkeleton} from './skeletons/SectionSkeletons';

type ExperienceViewMode = 'split' | 'visual' | 'code';

export function ExperienceSection() {
  const [viewMode, setViewMode] = useState<ExperienceViewMode>('visual');
  const [selectedExpId, setSelectedExpId] = useState<string>(experiences[0].id);
  const isLoading = useAsyncLoad(viewMode, 220, true);

  return (
    <section id="experience" className="content-shell py-20 lg:py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-normal tracking-tight sm:text-5xl">Experience</h2>
          <p className="mt-2 text-sm text-muted">3 years delivering production software.</p>
        </div>

        <div
          className="inline-flex w-fit items-center gap-1 rounded-lg border border-foreground/10 bg-surface p-1"
          role="tablist"
          aria-label="Experience view mode"
        >
          {(
            [
              {id: 'split', label: 'Split View'},
              {id: 'visual', label: 'Visual Cards'},
              {id: 'code', label: 'Array Code'},
            ] as const
          ).map((tab) => {
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setViewMode(tab.id)}
                className={`relative rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active ? 'text-on-accent' : 'text-foreground/65 hover:text-foreground'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="exp-view-pill"
                    transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                    className="absolute inset-0 rounded-md bg-accent"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {isLoading ? (
          <motion.div
            key={`exp-skeleton-${viewMode}`}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.15}}
            className={`mt-10 grid gap-8 ${
              viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
            }`}
          >
            {viewMode !== 'code' && (
              <div
                className={`flex flex-col ${
                  viewMode === 'split' ? 'lg:col-span-6' : 'w-full'
                }`}
              >
                {experiences.map((exp) => (
                  <ExperienceCardSkeleton key={exp.id} />
                ))}
              </div>
            )}
            {viewMode !== 'visual' && (
              <div className={viewMode === 'split' ? 'lg:col-span-6' : ''}>
                <CodeArraySkeleton rows={14} />
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key={viewMode}
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className={`mt-10 grid gap-8 ${
              viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
            }`}
          >
            {viewMode !== 'code' && (
              <div
                className={`flex flex-col ${
                  viewMode === 'split' ? 'lg:col-span-6' : 'w-full'
                }`}
              >
                {experiences.map((exp: ExperienceItem) => {
                  return (
                    <details
                      key={exp.id}
                      className="group border-t border-foreground/15 px-1 open:bg-surface sm:px-4"
                      onToggle={(event) => {
                        if (event.currentTarget.open) setSelectedExpId(exp.id);
                      }}
                    >
                      <summary className="grid cursor-pointer list-none items-center gap-2 py-5 sm:grid-cols-[1.15fr_1fr_auto] [&::-webkit-details-marker]:hidden">
                        <span>
                          <span className="block font-medium">{exp.role}</span>
                          <span className="mt-1 block text-xs text-muted">{exp.company}</span>
                        </span>
                        <span className="text-xs text-muted">{exp.period}</span>
                        <span aria-hidden="true" className="text-lg leading-none"><span className="group-open:hidden">+</span><span className="hidden group-open:inline">&minus;</span></span>
                      </summary>
                      <div className="pb-5 text-sm leading-relaxed text-muted">
                        <p>{exp.summary}</p>
                        <p className="mt-2 font-medium text-foreground">{exp.impactMetric}</p>
                        <ul className="mt-3 list-disc space-y-1 pl-4">
                          {exp.highlights.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                        <p className="mt-3 text-xs">{exp.stack.join(' / ')}</p>
                      </div>
                    </details>
                  );
                })}
              </div>
            )}

            {viewMode !== 'visual' && (
              <div className={viewMode === 'split' ? 'lg:col-span-6' : ''}>
                <div className={viewMode === 'split' ? 'lg:sticky lg:top-24' : ''}>
                  <CodeArrayViewer
                    variableName="experiences"
                    typeName="ExperienceItem"
                    fileName="src/data/experiences.ts"
                    items={experiences}
                    selectedId={selectedExpId}
                    onSelectItem={(item) => setSelectedExpId(item.id)}
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
