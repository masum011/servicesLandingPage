import type {ReactNode} from 'react';

interface SkeletonBaseProps {
  className?: string;
}

export function SkeletonBox({className = ''}: SkeletonBaseProps) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer rounded-md bg-foreground/[0.06] ${className}`}
    />
  );
}

interface HeadingSkeletonProps {
  variant?: 'hero' | 'section' | 'card' | 'sub';
  lines?: number;
  className?: string;
}

export function HeadingSkeleton({
  variant = 'section',
  lines = 1,
  className = '',
}: HeadingSkeletonProps) {
  const heightClass =
    variant === 'hero'
      ? 'h-10 sm:h-12'
      : variant === 'section'
      ? 'h-8 sm:h-9'
      : variant === 'card'
      ? 'h-6 sm:h-7'
      : 'h-5';

  return (
    <div aria-hidden="true" className={`space-y-2.5 ${className}`}>
      {Array.from({length: lines}).map((_, idx) => (
        <SkeletonBox
          key={idx}
          className={`${heightClass} ${
            idx === lines - 1 && lines > 1 ? 'w-4/5' : 'w-full'
          }`}
        />
      ))}
    </div>
  );
}

interface TextSkeletonProps {
  lines?: number;
  size?: 'xs' | 'sm' | 'base';
  lastLineWidth?: string;
  className?: string;
}

export function TextSkeleton({
  lines = 3,
  size = 'sm',
  lastLineWidth = 'w-2/3',
  className = '',
}: TextSkeletonProps) {
  const heightClass =
    size === 'xs' ? 'h-3' : size === 'sm' ? 'h-3.5' : 'h-4';

  return (
    <div aria-hidden="true" className={`space-y-2 ${className}`}>
      {Array.from({length: lines}).map((_, idx) => (
        <SkeletonBox
          key={idx}
          className={`${heightClass} ${
            idx === lines - 1 && lines > 1 ? lastLineWidth : 'w-full'
          }`}
        />
      ))}
    </div>
  );
}

interface ImageSkeletonProps {
  aspectClass?: string;
  roundedClass?: string;
  className?: string;
}

export function ImageSkeleton({
  aspectClass = 'aspect-[4/3]',
  roundedClass = 'rounded-none',
  className = '',
}: ImageSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer relative overflow-hidden bg-surface ${aspectClass} ${roundedClass} ${className}`}
    />
  );
}

interface ButtonSkeletonProps {
  size?: 'sm' | 'md' | 'lg';
  widthClass?: string;
  className?: string;
}

export function ButtonSkeleton({
  size = 'md',
  widthClass = 'w-32',
  className = '',
}: ButtonSkeletonProps) {
  const heightClass =
    size === 'sm' ? 'h-8' : size === 'md' ? 'h-10' : 'h-12';

  return (
    <SkeletonBox
      className={`rounded-lg ${heightClass} ${widthClass} ${className}`}
    />
  );
}

interface CardSkeletonProps {
  children: ReactNode;
  className?: string;
}

export function CardSkeleton({children, className = ''}: CardSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-2xl border border-foreground/10 bg-surface p-6 ${className}`}
    >
      {children}
    </div>
  );
}
