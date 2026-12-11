import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {techStackCategories} from '../data/portfolioData';
import {useAsyncLoad} from '../hooks/useAsyncLoad';
import {CodeArrayViewer} from './CodeArrayViewer';
import {CodeArraySkeleton, TechStackCardSkeleton} from './skeletons/SectionSkeletons';

export function TechStackSection() {
  const [showCodeArray, setShowCodeArray] = useState(false);
  const isLoading = useAsyncLoad(showCodeArray ? 'code' : 'matrix', 220, true);

  return (
    <section id="tech-stack" className="content-shell py-14 lg:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="mt-2 text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.045em] text-foreground [text-wrap:balance]">Tools and technologies</h2>
        </div>

        <div
          className="inline-flex w-fit items-center gap-1 rounded-lg border border-foreground/10 bg-surface p-1"
          role="tablist"
          aria-label="Tech stack view mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!showCodeArray}
            onClick={() => setShowCodeArray(false)}
            className={`relative rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              !showCodeArray ? 'text-on-accent' : 'text-foreground/65 hover:text-foreground'
            }`}
          >
            {!showCodeArray && (
              <motion.span
                layoutId="stack-view-pill"
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                className="absolute inset-0 rounded-md bg-accent"
              />
            )}
            <span className="relative z-10">Matrix View</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={showCodeArray}
            onClick={() => setShowCodeArray(true)}
            className={`relative rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              showCodeArray ? 'text-on-accent' : 'text-foreground/65 hover:text-foreground'
            }`}
          >
            {showCodeArray && (
              <motion.span
                layoutId="stack-view-pill"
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
            key={`stack-skeleton-${showCodeArray ? 'code' : 'matrix'}`}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.15}}
            className="mt-10"
          >
            {showCodeArray ? (
              <CodeArraySkeleton rows={14} />
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {techStackCategories.map((cat) => (
                  <TechStackCardSkeleton key={cat.id} />
                ))}
              </div>
            )}
          </motion.div>
        ) : !showCodeArray ? (
          <motion.div
            key="stack-matrix"
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {techStackCategories.map((category) => (
              <div
                key={category.id}
                className="flex flex-col justify-between border-t border-foreground/15 px-1 py-6"
              >
                <div>
                  <h3 className="text-xl font-medium tracking-tight text-foreground">{category.domain}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">{category.summary}</p>

                  <div className="mt-6 divide-y divide-foreground/10 border-t border-foreground/10">
                    {category.tools.map((tool) => (
                      <div key={tool.name} className="py-3.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-semibold text-foreground">{tool.name}</span>
                          <span className="font-mono text-xs text-accent tabular-nums">
                            {tool.version}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-foreground/65">{tool.focus}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="stack-code"
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="mt-10"
          >
            <CodeArrayViewer
              variableName="techStack"
              typeName="TechStackCategory"
              fileName="src/data/techStack.ts"
              items={techStackCategories}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
