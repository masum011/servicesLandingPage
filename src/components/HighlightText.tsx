import type {ReactNode} from 'react';

interface HighlightTextProps {
  children: ReactNode;
  variant?: 'accent' | 'marker' | 'underline';
  className?: string;
}

export function HighlightText({children, variant = 'accent', className = ''}: HighlightTextProps) {
  if (variant === 'marker') {
    return (
      <span
        className={`text-muted ${className}`}
      >
        {children}
      </span>
    );
  }

  if (variant === 'underline') {
    return (
      <span
        className={`text-accent underline decoration-accent decoration-2 underline-offset-4 font-semibold ${className}`}
      >
        {children}
      </span>
    );
  }

  return <span className={`text-accent ${className}`}>{children}</span>;
}
