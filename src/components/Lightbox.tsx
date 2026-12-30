import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { formatCounter, type MemoryItem } from '../utils/gallery';

interface LightboxProps {
  items: readonly MemoryItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (delta: number) => void;
}

export function Lightbox({ items, currentIndex, onClose, onNavigate }: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const current = items[currentIndex];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate(1);
      } else if (event.key === 'ArrowLeft') {
        onNavigate(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNavigate]);

  if (!current) {
    return null;
  }

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    if (startX === null || endX === null) {
      return;
    }
    const diff = endX - startX;
    if (Math.abs(diff) > 48) {
      onNavigate(diff < 0 ? 1 : -1);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${current.title}`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1d1317]/94 px-4 py-4 backdrop-blur-md sm:px-8 sm:py-6"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top toolbar */}
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-xs tracking-[0.14em] text-white/75 tabular-nums">
          <span>{formatCounter(currentIndex, items.length)}</span>
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          <span>{current.momentLabel}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main image stage */}
      <div
        className="relative mx-auto flex min-h-0 flex-1 w-full max-w-5xl items-center justify-center py-4"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            aria-label="Previous photo"
            className="absolute left-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#1d1317]/65 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:-left-2 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
        )}

        <div className="flex max-h-full max-w-full items-center justify-center px-12 sm:px-16">
          <img
            src={current.src}
            alt={current.alt}
            referrerPolicy="no-referrer"
            style={
              current.rotationDeg
                ? { transform: `rotate(${current.rotationDeg}deg)` }
                : undefined
            }
            className={`rounded-xl object-contain shadow-2xl ${
              current.rotationDeg
                ? 'max-h-[56vw] max-w-[60vh] sm:max-h-[50vw] sm:max-w-[62vh]'
                : 'max-h-[68vh] max-w-full'
            }`}
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate(1)}
            aria-label="Next photo"
            className="absolute right-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#1d1317]/65 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:-right-2 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Caption bar */}
      <div
        className="mx-auto w-full max-w-2xl text-center text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-serif text-2xl font-medium sm:text-3xl">{current.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-white/80">{current.caption}</p>
      </div>
    </div>
  );
}
