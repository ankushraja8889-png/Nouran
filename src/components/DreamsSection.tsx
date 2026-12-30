import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { DREAM_ITEMS } from '../data/memories';
import { useReveal } from '../hooks/useReveal';

export function DreamsSection() {
  const [expandedId, setExpandedId] = useState<string | null>('married');
  const [sectionRef, isVisible] = useReveal<HTMLElement>(0.1);

  const toggleDream = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="dreams"
      ref={sectionRef}
      className={`reveal-section relative z-10 border-t border-[#ecdadd] bg-[#f8ecee]/55 py-20 sm:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-[#b84a62] uppercase">
            04. Our Dreams
          </p>
          <h2 className="mt-2 font-serif text-[clamp(2.1rem,4vw,3.2rem)] leading-tight font-medium text-[#2d1f24]">
            The future we are building
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5c454d] sm:text-[15px]">
            Four promises we are growing toward with patience, effort, and faith.
          </p>
        </div>

        {/* Four animated dream cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {DREAM_ITEMS.map((dream, index) => {
            const isOpen = expandedId === dream.id;
            return (
              <article
                key={dream.id}
                className={`polaroid-shadow group flex flex-col overflow-hidden rounded-2xl border border-[#ebd7dc] bg-white transition-all duration-300 ease-out hover:-translate-y-1 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                {dream.accentImage && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#f2e5e8]">
                    <img
                      src={dream.accentImage}
                      alt={dream.accentAlt ?? dream.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                        dream.accentPosition ?? 'object-center'
                      }`}
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium tracking-[0.16em] text-[#b84a62] tabular-nums">
                        {dream.number}. Dream
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#2d1f24] sm:text-[28px]">
                        {dream.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleDream(dream.id)}
                      aria-expanded={isOpen}
                      aria-label={`${isOpen ? 'Hide' : 'Read'} promise for ${dream.title}`}
                      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e7cdd3] bg-[#fcf9f6] text-[#5c454d] transition-colors hover:border-[#b84a62] hover:text-[#b84a62] focus-visible:outline-2 focus-visible:outline-[#b84a62]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5c454d] sm:text-[15px]">
                    {dream.subtitle}
                  </p>

                  {isOpen && (
                    <div className="mt-4 border-t border-[#efe0e4] pt-4">
                      <p className="font-serif text-lg italic leading-relaxed text-[#3f2931]">
                        {dream.promise}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Exact closing message */}
        <p className="mx-auto mt-14 max-w-2xl text-center font-serif text-[clamp(1.6rem,3vw,2.25rem)] font-medium italic leading-snug text-[#b84a62]">
          “One day, these dreams will become our memories.”
        </p>
      </div>
    </section>
  );
}
