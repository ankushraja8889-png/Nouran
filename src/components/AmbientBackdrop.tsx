import type { CSSProperties } from 'react';

interface StarSpec {
  left: string;
  top: string;
  size: string;
  duration: string;
  delay: string;
  color: string;
}

const SOFT_STARS: readonly StarSpec[] = [
  { left: '8%', top: '14%', size: '6px', duration: '4.6s', delay: '0s', color: '#d7a4ae' },
  { left: '19%', top: '34%', size: '5px', duration: '5.2s', delay: '1.1s', color: '#dfc19a' },
  { left: '31%', top: '10%', size: '4px', duration: '3.9s', delay: '0.6s', color: '#d7a4ae' },
  { left: '68%', top: '16%', size: '5px', duration: '4.8s', delay: '1.8s', color: '#dfc19a' },
  { left: '83%', top: '28%', size: '6px', duration: '5.4s', delay: '0.4s', color: '#d7a4ae' },
  { left: '92%', top: '11%', size: '4px', duration: '4.1s', delay: '2.2s', color: '#dfc19a' },
  { left: '12%', top: '76%', size: '5px', duration: '4.9s', delay: '1.5s', color: '#dfc19a' },
  { left: '78%', top: '78%', size: '6px', duration: '5.1s', delay: '0.9s', color: '#d7a4ae' },
];

interface HeartSpec {
  left: string;
  bottom: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
}

const DRIFT_HEARTS: readonly HeartSpec[] = [
  { left: '11%', bottom: '8%', size: 12, duration: '11s', delay: '0s', driftX: '18px' },
  { left: '26%', bottom: '4%', size: 10, duration: '13s', delay: '3.2s', driftX: '-14px' },
  { left: '73%', bottom: '6%', size: 12, duration: '12s', delay: '1.8s', driftX: '16px' },
  { left: '88%', bottom: '12%', size: 10, duration: '14s', delay: '4.6s', driftX: '-18px' },
];

interface AmbientBackdropProps {
  variant?: 'welcome' | 'main';
}

export function AmbientBackdrop({ variant = 'main' }: AmbientBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle radial blush glow washes */}
      <div
        className={`absolute -top-36 -right-32 h-[420px] w-[420px] rounded-full blur-3xl ${
          variant === 'welcome' ? 'bg-[#f4d3da]/55' : 'bg-[#f4d3da]/35'
        }`}
      />
      <div
        className={`absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full blur-3xl ${
          variant === 'welcome' ? 'bg-[#f1dfc5]/50' : 'bg-[#f1dfc5]/30'
        }`}
      />

      {/* Delicate twinkling four-point stars */}
      {SOFT_STARS.map((star, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className="animate-twinkle absolute"
          style={
            {
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              color: star.color,
              '--duration': star.duration,
              '--delay': star.delay,
            } as CSSProperties
          }
        >
          <path
            fill="currentColor"
            d="M12 1.5l2.4 8.1L22.5 12l-8.1 2.4L12 22.5l-2.4-8.1L1.5 12l8.1-2.4z"
          />
        </svg>
      ))}

      {/* Quiet floating hearts — restrained for an editorial, adult aesthetic */}
      {DRIFT_HEARTS.map((heart, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className="animate-float-up absolute text-[#cc7a8c]/35"
          style={
            {
              left: heart.left,
              bottom: heart.bottom,
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              '--duration': heart.duration,
              '--delay': heart.delay,
              '--drift-x': heart.driftX,
            } as CSSProperties
          }
        >
          <path
            fill="currentColor"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      ))}
    </div>
  );
}
