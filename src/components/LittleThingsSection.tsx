import { FEATURED_ASSETS, LITTLE_THINGS_LINES } from '../data/memories';
import { useReveal } from '../hooks/useReveal';

interface LittleThingsSectionProps {
  onOpenMemoryById: (id: string) => void;
}

export function LittleThingsSection({ onOpenMemoryById }: LittleThingsSectionProps) {
  const [sectionRef, isVisible] = useReveal<HTMLElement>(0.12);

  return (
    <section
      id="little-things"
      ref={sectionRef}
      className={`reveal-section relative z-10 border-y border-[#ecdadd] bg-[#f8ecee]/65 py-20 sm:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial portrait stack */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <button
              type="button"
              onClick={() => onOpenMemoryById('nouran-playful')}
              className="polaroid-shadow group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#ebd7dc] bg-white p-3.5 text-left transition-transform duration-500 ease-out hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b84a62]"
              aria-label="Open full-screen photo: My Favorite Girl"
            >
              <div className="aspect-[4/5] w-full flex-1 overflow-hidden rounded-xl bg-[#f1e1e5]">
                <img
                  src={FEATURED_ASSETS.nouranPortrait}
                  alt="Portrait of Nouran wearing a navy hijab with a red star clip and making a peace sign"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-baseline justify-between gap-3 pt-3.5 pb-1 px-1">
                <p className="font-serif text-xl italic text-[#2d1f24]">Everything about you</p>
                <span className="text-xs text-[#6b535b] whitespace-nowrap">My favorite photo</span>
              </div>
            </button>

            {/* Matching star charms subtle diptych below the portrait */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onOpenMemoryById('star-keychain-girl')}
                className="polaroid-shadow group cursor-pointer overflow-hidden rounded-xl border border-[#ebd7dc] bg-white p-2 focus-visible:outline-2 focus-visible:outline-[#b84a62]"
                aria-label="View Your Little Star Charm"
              >
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-[#f3e6e8]">
                  <img
                    src={FEATURED_ASSETS.starKeychainGirl}
                    alt="Star keychain charm of a girl in a spotted hijab"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </button>
              <button
                type="button"
                onClick={() => onOpenMemoryById('star-keychain-boy')}
                className="polaroid-shadow group cursor-pointer overflow-hidden rounded-xl border border-[#ebd7dc] bg-white p-2 focus-visible:outline-2 focus-visible:outline-[#b84a62]"
                aria-label="View My Matching Star Charm"
              >
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-[#f3e6e8]">
                  <img
                    src={FEATURED_ASSETS.starKeychainBoy}
                    alt="Matching star keychain charm of a boy"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </button>
            </div>
          </div>

          {/* Right exact message laid out like an art-directed love poem */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] text-[#b84a62] uppercase">
              02. Little Things I Love
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.1rem,4vw,3.3rem)] leading-tight font-medium text-[#2d1f24]">
              Every quiet detail about you
            </h2>

            <div className="mt-8 space-y-6 border-t border-[#e3cad0] pt-8">
              {LITTLE_THINGS_LINES.map((line, index) => {
                const isLast = index === LITTLE_THINGS_LINES.length - 1;
                return (
                  <p
                    key={index}
                    className={`transition-all duration-700 ease-out ${
                      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                    } ${
                      isLast
                        ? 'pt-2 font-serif text-[clamp(1.65rem,3vw,2.2rem)] leading-snug font-medium italic text-[#b84a62]'
                        : 'font-serif text-[clamp(1.35rem,2.3vw,1.8rem)] leading-[1.48] text-[#2d1f24]'
                    }`}
                    style={{ transitionDelay: `${index * 110 + 120}ms` }}
                  >
                    {line}
                  </p>
                );
              })}
            </div>

            <p className="mt-8 text-xs tracking-[0.16em] text-[#6b535b] uppercase">
              Written from India · Kept for Nouran
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
