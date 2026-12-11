import {lazy, Suspense, useMemo, useState} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {projects, type ProjectItem} from '../data/portfolioData';
import {useAsyncLoad} from '../hooks/useAsyncLoad';
import {CodeArrayViewer} from './CodeArrayViewer';
import {ResilientImage} from './ResilientImage';
import {CodeArraySkeleton, ProjectCardSkeleton} from './skeletons/SectionSkeletons';

const ProjectModal = lazy(() => import('./ProjectModal').then(({ProjectModal}) => ({default: ProjectModal})));

const categories = ['All', 'Next.js', 'React.js', 'FinTech & RBAC', 'Full-Stack'] as const;
type CategoryFilter = (typeof categories)[number];
type ProjectViewMode = 'visual' | 'code';

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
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
  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3);

  return (
    <section id="projects" aria-labelledby="projects-title" className="content-shell py-10 sm:py-12 lg:py-14">
      <div className="flex flex-col items-center gap-6 text-center">
        <div>
          <p className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-canvas px-2 py-0.5 text-[11px]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" /> Portfolio
          </p>
          <h2 id="projects-title" className="mt-2 text-[clamp(2rem,4.4vw,3rem)] font-normal leading-tight tracking-[-0.05em]">Latest Works</h2>
        </div>

        {showAll && (
          <div className="flex flex-wrap justify-center gap-3">
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-foreground/10 bg-surface p-1"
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
                    className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active ? 'text-on-accent' : 'text-foreground/65 hover:text-foreground'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="proj-cat-pill"
                        transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                        className="absolute inset-0 rounded-md bg-accent"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div
              className="inline-flex items-center gap-1 rounded-lg border border-foreground/10 bg-surface p-1"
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
                    className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active ? 'text-foreground' : 'text-foreground/65 hover:text-foreground'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="proj-mode-pill"
                        transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                        className="absolute inset-0 rounded-md bg-raised ring-1 ring-accent"
                      />
                    )}
                    <span className="relative z-10">{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div id="project-gallery">
        <AnimatePresence mode="wait" initial={false}>
          {isLoading ? (
            <motion.div
              key={`skeleton-${activeCategory}-${viewMode}`}
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.15}}
              className="mt-7"
            >
              {viewMode === 'visual' ? (
                <div className="grid grid-cols-1 gap-x-3 gap-y-6 sm:grid-cols-3">
                  {Array.from({length: visibleProjects.length}).map((_, idx) => (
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
              className="mt-7 grid grid-cols-1 gap-x-3 gap-y-6 sm:grid-cols-3"
            >
              {visibleProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  layout="position"
                  initial={{opacity: 0, y: 12}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1]}}
                  className="min-w-0"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group block w-full cursor-pointer rounded-lg text-left"
                    aria-haspopup="dialog"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-raised">
                      <ResilientImage
                        src={project.image}
                        alt=""
                        fallbackTitle={project.title}
                        className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.04]"
                      />
                      <div aria-hidden="true" className={`absolute inset-0 grid place-items-center bg-black/25 transition-opacity ${!showAll && index === 1 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`}>
                        <span className="grid size-10 place-items-center rounded-full bg-accent text-on-accent">
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                      </div>
                    </div>
                    <h3 className="mt-2 text-sm font-medium leading-snug tracking-tight group-hover:underline">{project.title}</h3>
                    <p className="mt-0.5 text-[11px] text-muted">{project.category} &middot; {project.year}</p>
                  </button>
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
              className="mt-7"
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
      </div>

      {projects.length > 3 && (
        <button
          type="button"
          aria-expanded={showAll}
          aria-controls="project-gallery"
          onClick={() => {
            if (showAll) {
              setActiveCategory('All');
              setViewMode('visual');
            }
            setShowAll(!showAll);
          }}
          className="mx-auto mt-5 flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
        >
          <ArrowRight size={15} aria-hidden="true" />
          {showAll ? 'View Less' : 'View More'}
        </button>
      )}

      {selectedProject !== undefined && (
        <Suspense fallback={null}>
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </Suspense>
      )}
    </section>
  );
}
