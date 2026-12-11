import {useEffect, useRef, useState} from 'react';
import {Code2} from 'lucide-react';
import {ImageSkeleton} from './skeletons/SkeletonPrimitives';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({src, alt, fallbackTitle, className = ''}: ResilientImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  useEffect(() => {
    setStatus('loading');
    const img = imgRef.current;
    if (img && img.complete) {
      setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    }
  }, [src]);

  if (status === 'error') {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-raised via-inset to-raised border border-foreground/10 p-6 text-center ${className}`}
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/25 text-accent">
          <Code2 className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="text-sm font-medium text-foreground/90">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      {status === 'loading' && (
        <ImageSkeleton
          aspectClass=""
          className="absolute inset-0 h-full w-full"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`relative ${className}`}
      />
    </div>
  );
}
