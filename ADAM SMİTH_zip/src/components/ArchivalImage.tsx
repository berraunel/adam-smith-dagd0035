import { useEffect, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  caption?: string;
  figureNumber?: string;
  aspectClass?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  matInDark?: boolean;
  fit?: 'contain' | 'cover';
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
}

export function ArchivalImage({
  src,
  alt,
  caption,
  figureNumber,
  aspectClass = 'aspect-[1200/896]',
  imgClassName = '',
  fallbackTitle,
  matInDark = false,
  fit = 'contain',
  width,
  height,
  loading = 'lazy',
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setHasError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setHasError(true);
    }
  }, [src]);

  const fitClass = fit === 'cover' ? 'object-cover' : 'object-contain';

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden border ${
          matInDark
            ? 'border-hairline bg-[#f5efe6] dark:border-[#b58e4a]/45 dark:p-2.5'
            : 'border-hairline bg-surface'
        }`}
      >
        <div
          className={`relative w-full overflow-hidden ${
            matInDark ? 'bg-[#f5efe6]' : 'bg-surface'
          } ${aspectClass}`}
        >
          {hasError ? (
            <div
              role="img"
              aria-label={alt}
              className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#ece4d7] px-6 text-center text-[#555c65] dark:bg-[#1e2a38] dark:text-[#ded5c6]"
            >
              <BookOpen
                className="h-7 w-7 stroke-[1.25] text-[#8c3b2b] dark:text-[#b58e4a]"
                aria-hidden="true"
              />
              <span className="font-display text-lg text-[#1e2a38] dark:text-[#f5efe6]">
                {fallbackTitle || alt}
              </span>
            </div>
          ) : (
            <img
              ref={imgRef}
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading={loading}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className={`block h-full w-full object-center ${fitClass} ${imgClassName}`}
            />
          )}
        </div>
      </div>
      {(figureNumber || caption) && (
        <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-x-2 text-xs leading-relaxed text-ink-muted">
          {figureNumber && (
            <span className="font-mono text-[11px] tracking-wide text-brass tabular-nums">
              {figureNumber}
            </span>
          )}
          {figureNumber && caption && <span aria-hidden="true">·</span>}
          {caption && <span className="font-serif italic">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
