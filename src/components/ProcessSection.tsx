import {useState} from 'react';
import {CheckCircle2} from 'lucide-react';
import {motion} from 'motion/react';
import {developmentProcess, whyWorkWithMe} from '../data/portfolioData';
import {useAsyncLoad} from '../hooks/useAsyncLoad';
import {HighlightText} from './HighlightText';
import {ProcessStepSkeleton} from './skeletons/SectionSkeletons';
import {SkeletonBox, TextSkeleton} from './skeletons/SkeletonPrimitives';

export function ProcessSection() {
  const [activeStepId, setActiveStepId] = useState<string>(developmentProcess[0].id);
  const isLoading = useAsyncLoad('process', 220, true);
  const activeStep =
    developmentProcess.find((s) => s.id === activeStepId) ?? developmentProcess[0];

  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-acid">02. Development Process</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-bone sm:text-4xl [text-wrap:balance]">
          Predictable delivery from{' '}
          <HighlightText variant="accent">discovery to VPS launch</HighlightText>
        </h2>
        <p className="mt-3 text-base text-bone/75">
          Every project follows an eight-stage engineering workflow with transparent milestones, clean code, and measurable performance benchmarks.
        </p>
      </div>

      <div
        aria-busy={isLoading}
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {isLoading
          ? developmentProcess.map((item) => <ProcessStepSkeleton key={item.id} />)
          : developmentProcess.map((item) => {
              const isActive = item.id === activeStep.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveStepId(item.id)}
                  whileHover={{y: -2}}
                  transition={{duration: 0.15}}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid ${
                    isActive
                      ? 'border-acid bg-clay-raised'
                      : 'border-bone/10 bg-clay-surface hover:border-bone/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-acid tabular-nums">
                        Step {item.step}
                      </span>
                      <span className="font-mono text-[11px] text-bone/55">{item.deliverable}</span>
                    </div>
                    <span className="mt-3 block font-display text-base font-bold text-bone">{item.title}</span>
                    <p className="mt-2 text-xs leading-relaxed text-bone/75">{item.summary}</p>
                  </div>
                </motion.button>
              );
            })}
      </div>

      <div className="mt-14 rounded-2xl border border-acid/30 bg-clay-surface p-7 sm:p-9">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-acid">Why Work With Me</p>
          <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-bone sm:text-3xl">
            Senior ownership without agency overhead
          </h3>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading
            ? whyWorkWithMe.map((item) => (
                <div key={item.id} className="border-t border-bone/10 pt-4" aria-hidden="true">
                  <div className="flex items-start gap-2.5">
                    <SkeletonBox className="mt-0.5 h-4 w-4 shrink-0 rounded-full" />
                    <div className="w-full space-y-2">
                      <SkeletonBox className="h-4 w-3/4" />
                      <TextSkeleton lines={2} size="xs" lastLineWidth="w-5/6" />
                    </div>
                  </div>
                </div>
              ))
            : whyWorkWithMe.map((item) => (
                <div key={item.id} className="border-t border-bone/10 pt-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-acid"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-bone">{item.title}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-bone/75">{item.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
