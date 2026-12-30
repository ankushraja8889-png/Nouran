import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

interface BgStar {
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
}

const FIREWORK_COLORS = ['#f6cfd8', '#e8c9a1', '#fff3e8', '#df93a5', '#f2b8a0'];

interface FinalSurpriseSectionProps {
  onReturnToEnvelope: () => void;
}

export function FinalSurpriseSection({ onReturnToEnvelope }: FinalSurpriseSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstRef = useRef<((count?: number) => void) | null>(null);
  const [burstCount, setBurstCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = false;
    let lastAutoBurst = 0;
    const particles: Particle[] = [];
    const stars: BgStar[] = [];

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars.length = 0;
      const starTotal = Math.min(68, Math.floor((width * height) / 14000));
      for (let i = 0; i < starTotal; i += 1) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.8 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          speed: 0.0008 + Math.random() * 0.0014,
        });
      }
    };

    const spawnBurst = (originX?: number, originY?: number) => {
      const cx = originX ?? width * (0.18 + Math.random() * 0.64);
      const cy = originY ?? height * (0.18 + Math.random() * 0.42);
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const count = 34;

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.1 + Math.random() * 2.5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.009 + Math.random() * 0.008,
          size: 1.5 + Math.random() * 1.8,
          color: i % 5 === 0 ? '#fffaf4' : color,
        });
      }
    };

    burstRef.current = (count = 2) => {
      for (let i = 0; i < count; i += 1) {
        window.setTimeout(() => {
          spawnBurst();
        }, i * 240);
      }
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle twinkling background stars
      for (const star of stars) {
        const alpha = prefersReducedMotion
          ? 0.5
          : 0.25 + 0.58 * (0.5 + 0.5 * Math.sin(time * star.speed + star.phase));
        ctx.fillStyle = `rgba(255, 240, 232, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion && visible) {
        if (time - lastAutoBurst > 2400) {
          spawnBurst();
          lastAutoBurst = time;
        }

        for (let i = particles.length - 1; i >= 0; i -= 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.022;
          p.vx *= 0.986;
          p.vy *= 0.986;
          p.alpha -= p.decay;

          if (p.alpha <= 0.02) {
            particles.splice(i, 1);
            continue;
          }

          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (visible && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible) {
            if (!prefersReducedMotion) {
              spawnBurst(width * 0.3, height * 0.28);
              spawnBurst(width * 0.72, height * 0.34);
              lastAutoBurst = performance.now();
              rafId = window.requestAnimationFrame(drawFrame);
            } else {
              drawFrame(0);
            }
          } else if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      burstRef.current = null;
    };
  }, []);

  const handleLaunchFireworks = () => {
    setBurstCount((prev) => prev + 1);
    burstRef.current?.(3);
  };

  return (
    <section
      id="surprise"
      ref={sectionRef}
      className="relative z-10 flex min-h-[78vh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#2a1822] via-[#211520] to-[#1a1019] px-5 py-24 text-center text-[#fff8f5] sm:px-8 sm:py-32"
    >
      {/* Subtle champagne & blush fireworks canvas */}
      <canvas
        ref={canvasRef}
        data-testid="fireworks-canvas"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Soft ambient wine-rose glow behind text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b84a62]/20 blur-3xl sm:h-[520px] sm:w-[520px]"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="text-xs font-medium tracking-[0.26em] text-[#e8c9a1] uppercase">
          05. Final Surprise · 2027
        </p>

        <h2 className="mt-5 font-serif text-[clamp(2.6rem,6vw,4.8rem)] leading-[1.06] font-medium tracking-tight text-white">
          Happy New Year, Nouran <span className="text-[#f2a6b6]">♡</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl font-serif text-[clamp(1.35rem,2.5vw,1.9rem)] italic leading-relaxed text-[#f7e7ea]">
          “From two people with a thousand dreams to two people living them.”
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleLaunchFireworks}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#e8c9a1] px-7 py-3 text-sm font-medium text-[#211520] shadow-[0_14px_30px_-10px_rgba(232,201,161,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f2dac0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8c9a1] whitespace-nowrap"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{burstCount > 0 ? 'Launch More Fireworks' : 'Launch Fireworks'}</span>
          </button>

          <button
            type="button"
            onClick={onReturnToEnvelope}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/8 px-7 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Replay Welcome Envelope</span>
          </button>
        </div>

        <footer className="mt-20 border-t border-white/12 pt-8 text-xs tracking-[0.14em] text-white/60">
          <span>Our Little World ♡</span>
          <span aria-hidden="true" className="mx-2.5">
            ·
          </span>
          <span>Made with love for Nouran</span>
          <span aria-hidden="true" className="mx-2.5">
            ·
          </span>
          <span>New Year 2027</span>
        </footer>
      </div>
    </section>
  );
}
