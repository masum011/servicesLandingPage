import {lazy, Suspense, useMemo, useState} from 'react';
import {ArrowUpRight, ExternalLink, Github} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {projects, type ProjectItem} from '../data/portfolioData';
import {useAsyncLoad} from '../hooks/useAsyncLoad';
import {CodeArrayViewer} from './CodeArrayViewer';
import {HighlightText} from './HighlightText';
import {ResilientImage} from './ResilientImage';
import {CodeArraySkeleton, ProjectCardSkeleton} from './skeletons/SectionSkeletons';

const ProjectModal = lazy(() => import('./ProjectModal').then(({ProjectModal}) => ({default: ProjectModal})));

const categories = ['All', 'Next.js', 'React.js', 'FinTech & RBAC', 'Full-Stack'] as const;
type CategoryFilter = (typeof categories)[number];
type ProjectViewMode = 'visual' | 'code';

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [viewMode, setViewMode] = useState<ProjectViewMode>('visual');
  // Keep the modal mounted after the first selection so its exit animation can finish.
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>();

  const isLoading = useAsyncLoad(`${activeCategory}-${viewMode}`, 240, true);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter(
      (project) =>
        project.category === activeCategory ||
        project.stack.some((tech) => tech.toLowerCase().includes(activeCategory.toLowerCase()))
    );
  }, [activeCategory]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-acid">03. Client Case Studies</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-bone sm:text-4xl [text-wrap:balance]">
            Live web applications{' '}
            <HighlightText variant="accent">shipped to production</HighlightText>
          </h2>
          <p className="mt-3 text-base text-bone/75">
            Inspect client case studies with key deliverables, live demos, GitHub links, or switch to{' '}
            <HighlightText variant="underline">Array Code</HighlightText>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-bone/10 bg-clay-surface p-1"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid ${
                    active ? 'text-ink' : 'text-bone/65 hover:text-bone'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="proj-cat-pill"
                      transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                      className="absolute inset-0 rounded-md bg-acid"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-lg border border-bone/10 bg-clay-surface p-1"
            role="tablist"
            aria-label="Projects view mode"
          >
            {(
              [
                {id: 'visual', label: 'Case Studies'},
                {id: 'code', label: 'Array Code'},
              ] as const
            ).map((mode) => {
              const active = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(mode.id)}
                  className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid ${
                    active ? 'text-bone' : 'text-bone/65 hover:text-bone'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="proj-mode-pill"
                      transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                      className="absolute inset-0 rounded-md bg-clay-raised ring-1 ring-acid"
                    />
                  )}
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {isLoading ? (
          <motion.div
            key={`skeleton-${activeCategory}-${viewMode}`}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.15}}
            className="mt-10"
          >
            {viewMode === 'visual' ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {Array.from({length: Math.max(filteredProjects.length, 2)}).map((_, idx) => (
                  <ProjectCardSkeleton key={idx} />
                ))}
              </div>
            ) : (
              <CodeArraySkeleton rows={14} />
            )}
          </motion.div>
        ) : viewMode === 'visual' ? (
          <motion.div
            key={`visual-${activeCategory}`}
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2"
          >
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout="position"
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1]}}
                onClick={() => setSelectedProject(project)}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-bone/10 bg-clay-surface transition-colors duration-150 hover:border-acid/70"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-bone/10 bg-clay-deep">
                    <ResilientImage
                      src={project.image}
                      alt=""
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-clay-surface/90 via-transparent to-transparent" />
                    <div className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-acid text-ink transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 text-xs text-bone/60">
                      <span>
                        {project.category} · {project.role}
                      </span>
                      <span className="font-mono text-acid tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-bold text-bone transition-colors duration-150 group-hover:text-acid sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-bone/80">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-bone/10 pt-4 text-xs text-bone/80">
                      {project.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-acid"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                  <p className="font-mono text-xs text-bone/60">
                    {project.stack.join(' · ')}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-bone/10 pt-4">
                    <div className="flex items-center gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex h-8 items-center gap-1.5 rounded-md bg-acid px-3 text-xs font-semibold text-ink transition-colors hover:bg-acid-soft whitespace-nowrap"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-bone/15 px-3 text-xs font-medium text-bone/85 transition-colors hover:border-acid hover:text-acid whitespace-nowrap"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          GitHub
                        </a>
                      )}
                    </div>

                    <span className="text-xs font-medium text-acid">Case Study →</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={`code-${activeCategory}`}
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="mt-10"
          >
            <CodeArrayViewer
              variableName="projects"
              typeName="ProjectItem"
              fileName="src/data/projects.ts"
              items={filteredProjects}
              selectedId={selectedProject?.id}
              onSelectItem={(item) => setSelectedProject(item)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {selectedProject !== undefined && (
        <Suspense fallback={null}>
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </Suspense>
      )}
    </section>
  );
}
