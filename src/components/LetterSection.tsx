import { useState } from 'react';
import { Heart, MailOpen } from 'lucide-react';
import { LETTER_PARAGRAPHS } from '../data/memories';
import { useReveal } from '../hooks/useReveal';

export function LetterSection() {
  const [sectionRef, isVisible] = useReveal<HTMLElement>(0.1);
  const [sealStamped, setSealStamped] = useState(false);

  return (
    <section
      id="letter"
      ref={sectionRef}
      className={`reveal-section relative z-10 py-20 sm:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-[#b84a62] uppercase">
            03. A Letter For You
          </p>
          <h2 className="mt-2 font-serif text-[clamp(2.1rem,4vw,3.2rem)] leading-tight font-medium text-[#2d1f24]">
            Words kept on paper
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#5c454d]">
            An honest note for the year ahead — written slowly, kept permanently.
          </p>
        </div>

        {/* Premium cotton stationery sheet */}
        <article className="letter-paper relative mt-12 rounded-2xl border border-[#ebd7dc] px-7 py-10 sm:px-14 sm:py-16">
          {/* Decorative postmark & date row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ead6db] pb-6">
            <div className="text-xs tracking-[0.16em] text-[#7a5d66] uppercase">
              New Year 2027 · Personal Letter
            </div>

            <div className="flex items-center gap-2 text-xs text-[#7a5d66]">
              <MailOpen className="h-3.5 w-3.5 text-[#b84a62]" aria-hidden="true" />
              <span>India → Egypt</span>
            </div>
          </div>

          {/* Complete exact letter */}
          <div className="mt-8 space-y-6 font-serif text-[clamp(1.22rem,2.1vw,1.5rem)] leading-[1.82] text-[#2d1f24]">
            {LETTER_PARAGRAPHS.map((paragraph, idx) => {
              const isGreeting = idx === 0;
              const isClosingWish = idx === LETTER_PARAGRAPHS.length - 2;
              const isSignature = idx === LETTER_PARAGRAPHS.length - 1;

              return (
                <p
                  key={idx}
                  className={
                    isGreeting
                      ? 'text-[1.45em] font-medium italic text-[#b84a62]'
                      : isClosingWish
                        ? 'pt-2 font-medium italic text-[#b84a62]'
                        : isSignature
                          ? 'text-[1.15em] italic text-[#2d1f24]'
                          : 'italic text-[#342329]'
                  }
                >
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Interactive wax seal keepsake stamp */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#ead6db] pt-7">
            <p className="text-xs text-[#6b535b]">
              {sealStamped
                ? 'Sealed with love for 2027 ♡'
                : 'Tap the wax seal to stamp this letter'}
            </p>

            <button
              type="button"
              onClick={() => setSealStamped((prev) => !prev)}
              aria-pressed={sealStamped}
              aria-label={sealStamped ? 'Remove wax seal stamp highlight' : 'Stamp letter with heart wax seal'}
              className={`inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b84a62] ${
                sealStamped
                  ? 'scale-105 bg-[#b84a62] text-white shadow-[0_10px_24px_-6px_rgba(184,74,98,0.75)] ring-4 ring-[#f2d2da]'
                  : 'bg-[#b84a62]/90 text-white shadow-[0_8px_18px_-8px_rgba(184,74,98,0.65)] hover:scale-105 hover:bg-[#b84a62]'
              }`}
            >
              <Heart
                className={`h-6 w-6 transition-transform duration-300 ${
                  sealStamped ? 'scale-110 fill-current' : 'fill-current/85'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
