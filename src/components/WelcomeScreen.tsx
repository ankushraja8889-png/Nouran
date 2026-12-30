import { useState } from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { FEATURED_ASSETS } from '../data/memories';

interface WelcomeScreenProps {
  onEnter: () => void;
  isExiting: boolean;
}

export function WelcomeScreen({ onEnter, isExiting }: WelcomeScreenProps) {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  const handleEnter = () => {
    setEnvelopeOpen(true);
    window.setTimeout(() => {
      onEnter();
    }, 340);
  };

  return (
    <section
      aria-label="Welcome screen"
      className={`fixed inset-0 z-50 flex min-h-dvh flex-col items-center justify-center overflow-y-auto bg-gradient-to-b from-[#fcf9f6] via-[#f9eef0] to-[#f4e4e7] px-6 py-10 transition-all duration-700 ease-out ${
        isExiting ? 'pointer-events-none scale-[1.03] opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      {/* Subtle radial blush glow behind the envelope */}
      <div
        aria-hidden="true"
        className="animate-soft-glow pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f0c7d1]/40 blur-3xl sm:h-[480px] sm:w-[480px]"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        {/* Quiet top dedication line (no pill enclosure) */}
        <p className="animate-fade-in-up text-xs font-medium tracking-[0.22em] text-[#6b535b] uppercase">
          New Year 2027 · A Keepsake Gift
        </p>

        {/* Animated tactile wax-sealed envelope with keepsake preview */}
        <button
          type="button"
          onClick={() => setEnvelopeOpen((prev) => !prev)}
          aria-expanded={envelopeOpen}
          aria-label="Toggle love letter envelope preview"
          className="animate-gentle-bob group relative mt-8 mb-8 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#b84a62]"
        >
          <div className="relative h-44 w-64 sm:h-52 sm:w-80">
            {/* Soft shadow under envelope */}
            <div className="absolute right-4 -bottom-4 left-4 h-7 rounded-full bg-[#5a2936]/15 blur-xl transition-transform duration-500 group-hover:scale-105" />

            {/* Envelope back */}
            <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#e7cdd3] bg-[#fffaf7] shadow-[0_20px_50px_-24px_rgba(78,34,47,0.3)]">
              {/* Rising inner keepsake card peeking out when opened */}
              <div
                className={`absolute right-4 left-4 flex flex-col items-center rounded-lg border border-[#edd9de] bg-white px-4 pt-3 pb-5 shadow-md transition-transform duration-500 ease-out ${
                  envelopeOpen ? '-translate-y-10 sm:-translate-y-12' : 'translate-y-7 group-hover:-translate-y-3'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#edd9de] bg-[#f8ecee]">
                    <img
                      src={FEATURED_ASSETS.birthdayKiss}
                      alt="Childhood birthday keepsake"
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-left">
                    <p className="font-serif text-base font-medium text-[#2d1f24]">For Nouran</p>
                    <p className="text-[11px] text-[#6b535b]">Egypt &amp; India · 2027</p>
                  </div>
                </div>
              </div>

              {/* Envelope side folds */}
              <svg
                viewBox="0 0 320 208"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              >
                <polygon points="0,0 160,118 0,208" fill="#fdf2f4" />
                <polygon points="320,0 160,118 320,208" fill="#faeef1" />
                <polygon points="0,208 160,104 320,208" fill="#fffaf8" />
                <path
                  d="M0 208 L160 104 L320 208"
                  fill="none"
                  stroke="#e7cdd3"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Glowing heart wax seal */}
              <div
                className={`absolute top-[54%] left-1/2 z-40 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#b84a62] text-white shadow-[0_8px_24px_-4px_rgba(184,74,98,0.65)] ring-4 ring-[#fffaf7]/90 transition-all duration-300 ${
                  envelopeOpen
                    ? 'scale-75 translate-y-1 opacity-0'
                    : 'group-hover:scale-110'
                }`}
              >
                <Heart className="h-5 w-5 fill-current" aria-hidden="true" />
              </div>
            </div>

            {/* Top envelope flap */}
            <svg
              viewBox="0 0 320 116"
              preserveAspectRatio="none"
              aria-hidden="true"
              className={`pointer-events-none absolute top-0 left-0 z-30 h-[56%] w-full origin-top transition-transform duration-500 ease-out ${
                envelopeOpen ? 'scale-y-[-0.82]' : 'group-hover:scale-y-[0.94]'
              }`}
              style={{ filter: 'drop-shadow(0 6px 10px rgba(88, 36, 52, 0.08))' }}
            >
              <polygon
                points="0,0 320,0 160,114"
                fill={envelopeOpen ? '#f5dfe4' : '#fbf0f2'}
                stroke="#e7cdd3"
                strokeWidth="1.4"
              />
            </svg>
          </div>
          <span className="sr-only">Tap envelope to peek inside</span>
        </button>

        {/* Main Welcome Heading */}
        <h1
          className="animate-fade-in-up font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] font-medium tracking-tight text-[#2d1f24]"
          style={{ animationDelay: '0.08s' }}
        >
          Our Little World <span className="text-[#b84a62]">♡</span>
        </h1>

        <p
          className="animate-fade-in-up mt-4 max-w-md text-base leading-relaxed text-[#5c454d] sm:text-lg"
          style={{ animationDelay: '0.16s' }}
        >
          A little place filled with memories, dreams and love.
        </p>

        <p
          className="animate-fade-in-up mt-3 font-serif text-lg italic text-[#b84a62] sm:text-xl"
          style={{ animationDelay: '0.22s' }}
        >
          Made especially for Nouran
        </p>

        {/* Primary Entry Button */}
        <div className="animate-fade-in-up mt-9" style={{ animationDelay: '0.28s' }}>
          <button
            type="button"
            onClick={handleEnter}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#b84a62] px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(184,74,98,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9f3c52] hover:shadow-[0_18px_36px_-10px_rgba(159,60,82,0.72)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b84a62] active:translate-y-0 whitespace-nowrap sm:text-[15px]"
          >
            <span>Enter Our Little World ♡</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
