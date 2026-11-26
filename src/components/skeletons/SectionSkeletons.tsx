import type {ReactNode} from 'react';
import {
  ButtonSkeleton,
  CardSkeleton,
  HeadingSkeleton,
  ImageSkeleton,
  SkeletonBox,
  TextSkeleton,
} from './SkeletonPrimitives';

interface SectionSkeletonProps {
  hasTabs?: boolean;
  children: ReactNode;
}

export function SectionSkeleton({hasTabs = false, children}: SectionSkeletonProps) {
  return (
    <div aria-busy="true" aria-label="Loading section content">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="w-full max-w-2xl space-y-3">
          <SkeletonBox className="h-4 w-44" />
          <HeadingSkeleton variant="section" lines={1} className="max-w-xl" />
          <TextSkeleton lines={2} size="base" lastLineWidth="w-3/4" />
        </div>
        {hasTabs && (
          <SkeletonBox className="h-10 w-56 shrink-0 rounded-lg" />
        )}
      </div>
      <div className="mt-10">{children}</div>
    </div>
  );
}

export function HeroSectionSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading hero section"
      className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="space-y-5 lg:col-span-6">
          <SkeletonBox className="h-4 w-72" />
          <HeadingSkeleton variant="hero" lines={3} />
          <TextSkeleton lines={3} size="base" lastLineWidth="w-4/5" />
          <div className="flex flex-wrap gap-4 pt-2">
            <ButtonSkeleton size="lg" widthClass="w-44" />
            <ButtonSkeleton size="lg" widthClass="w-36" />
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonSkeleton size="md" widthClass="w-28" />
            <ButtonSkeleton size="md" widthClass="w-24" />
            <SkeletonBox className="h-10 w-10 rounded-lg" />
            <SkeletonBox className="h-10 w-10 rounded-lg" />
            <SkeletonBox className="h-10 w-16 rounded-lg" />
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#120D0A]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <SkeletonBox className="h-3 w-3 rounded-full" />
                <SkeletonBox className="h-3 w-3 rounded-full" />
                <SkeletonBox className="h-3 w-3 rounded-full" />
              </div>
              <SkeletonBox className="h-7 w-20 rounded-md" />
            </div>
            <div className="space-y-3 px-6 py-7">
              <SkeletonBox className="h-4 w-40" />
              <SkeletonBox className="h-4 w-56" />
              <SkeletonBox className="h-4 w-full" />
              <SkeletonBox className="h-4 w-5/6" />
              <SkeletonBox className="h-4 w-3/4" />
              <SkeletonBox className="h-4 w-4/5" />
              <SkeletonBox className="h-4 w-1/2" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-[#14100E] p-6 sm:grid-cols-4">
        {Array.from({length: 4}).map((_, idx) => (
          <div
            key={idx}
            className={`space-y-2 ${idx !== 0 ? 'sm:border-l sm:border-white/10 sm:pl-6' : ''}`}
          >
            <SkeletonBox className="h-8 w-28" />
            <SkeletonBox className="h-3.5 w-36" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServiceCardSkeleton({featured = false}: {featured?: boolean}) {
  return (
    <CardSkeleton
      className={`flex flex-col justify-between ${featured ? 'md:col-span-2' : ''}`}
    >
      <div>
        <div className="flex items-center justify-between">
          <SkeletonBox className="h-10 w-10 rounded-lg" />
          <SkeletonBox className="h-3.5 w-6" />
        </div>
        <HeadingSkeleton variant="card" className="mt-5 w-3/4" />
        <TextSkeleton lines={2} size="sm" lastLineWidth="w-5/6" className="mt-3" />
      </div>
      <div className="mt-5 border-t border-white/10 pt-4">
        <SkeletonBox className="h-3 w-4/5" />
      </div>
    </CardSkeleton>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#14100E]"
    >
      <div>
        <ImageSkeleton aspectClass="aspect-[4/3]" className="border-b border-white/10" />
        <div className="p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <SkeletonBox className="h-3 w-36" />
            <SkeletonBox className="h-3 w-10" />
          </div>
          <HeadingSkeleton variant="card" className="mt-3 w-4/5" />
          <TextSkeleton lines={2} size="sm" lastLineWidth="w-11/12" className="mt-3" />
          <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
            <SkeletonBox className="h-3 w-5/6" />
            <SkeletonBox className="h-3 w-4/5" />
            <SkeletonBox className="h-3 w-3/4" />
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 sm:px-7 sm:pb-7">
        <SkeletonBox className="h-3 w-3/4" />
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
          <div className="flex items-center gap-3">
            <ButtonSkeleton size="sm" widthClass="w-24" />
            <ButtonSkeleton size="sm" widthClass="w-20" />
          </div>
          <SkeletonBox className="h-3.5 w-20" />
        </div>
      </div>
    </div>
  );
}

export function TechStackCardSkeleton() {
  return (
    <CardSkeleton className="p-7">
      <HeadingSkeleton variant="card" className="w-1/2" />
      <TextSkeleton lines={2} size="sm" lastLineWidth="w-4/5" className="mt-2.5" />
      <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
        {Array.from({length: 4}).map((_, idx) => (
          <div key={idx} className="space-y-2 py-3.5">
            <div className="flex items-center justify-between">
              <SkeletonBox className="h-4 w-40" />
              <SkeletonBox className="h-3 w-20" />
            </div>
            <SkeletonBox className="h-3 w-5/6" />
          </div>
        ))}
      </div>
    </CardSkeleton>
  );
}

export function ExperienceCardSkeleton() {
  return (
    <CardSkeleton>
      <div className="flex items-center justify-between gap-2">
        <SkeletonBox className="h-3 w-44" />
        <SkeletonBox className="h-3 w-28" />
      </div>
      <HeadingSkeleton variant="card" className="mt-3 w-2/3" />
      <SkeletonBox className="mt-2.5 h-3.5 w-3/4" />
      <TextSkeleton lines={2} size="sm" lastLineWidth="w-5/6" className="mt-3.5" />
      <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
        <SkeletonBox className="h-3 w-full" />
        <SkeletonBox className="h-3 w-11/12" />
        <SkeletonBox className="h-3 w-4/5" />
      </div>
      <SkeletonBox className="mt-5 h-3 w-3/4" />
    </CardSkeleton>
  );
}

export function CodeArraySkeleton({rows = 12}: {rows?: number}) {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#0E0B09]"
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-[#17120F] px-5 py-3">
        <div className="flex items-center gap-3">
          <SkeletonBox className="h-3.5 w-36" />
          <SkeletonBox className="h-3.5 w-16" />
        </div>
        <ButtonSkeleton size="sm" widthClass="w-24" />
      </div>
      <div className="space-y-2.5 p-5">
        {Array.from({length: rows}).map((_, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <SkeletonBox className="h-3 w-5 shrink-0" />
            <SkeletonBox
              className={`h-3.5 ${
                idx % 4 === 0
                  ? 'w-1/3'
                  : idx % 4 === 1
                  ? 'w-3/4'
                  : idx % 4 === 2
                  ? 'w-2/3'
                  : 'w-1/2'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProcessStepSkeleton() {
  return (
    <CardSkeleton className="p-5">
      <div className="flex items-center justify-between">
        <SkeletonBox className="h-3 w-14" />
        <SkeletonBox className="h-3 w-24" />
      </div>
      <HeadingSkeleton variant="sub" className="mt-3 w-3/4" />
      <TextSkeleton lines={2} size="xs" lastLineWidth="w-4/5" className="mt-2.5" />
    </CardSkeleton>
  );
}

export function TestimonialCardSkeleton() {
  return (
    <CardSkeleton className="flex flex-col justify-between p-6">
      <TextSkeleton lines={3} size="sm" lastLineWidth="w-3/4" />
      <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
        <SkeletonBox className="h-10 w-10 shrink-0 rounded-full" />
        <div className="w-full space-y-1.5">
          <SkeletonBox className="h-3.5 w-32" />
          <SkeletonBox className="h-3 w-44" />
        </div>
      </div>
    </CardSkeleton>
  );
}
