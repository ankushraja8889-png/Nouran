import { ArrowDown, Plane } from 'lucide-react';
import { FEATURED_ASSETS } from '../data/memories';

interface HeroSectionProps {
  onOpenMemoryById: (id: string) => void;
}

export function HeroSection({ onOpenMemoryById }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative z-10 overflow-x-clip border-b border-[#eedee1] bg-gradient-to-b from-[#fcf9f6] via-[#fcf9f6] to-[#f8ecee]/55 pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Split-screen editorial hero */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Greeting & narrative */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] text-[#b84a62] uppercase">
              Welcome, Nouran · New Year 2027
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.35rem)] leading-[1.06] font-medium tracking-tight text-[#2d1f24]">
              A new year, the same{' '}
              <span className="italic text-[#b84a62]">little world</span> made for you.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5c454d] sm:text-[17px]">
              Happy New Year 2027, Nouran. Across every quiet mile between India and Egypt, this
              little corner holds our favorite memories, every reason I admire you, a letter from
              my heart, and the future I keep dreaming of with you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#memories"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#b84a62] px-7 py-3 text-sm font-medium text-white shadow-[0_12px_26px_-10px_rgba(184,74,98,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9f3c52] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b84a62] whitespace-nowrap"
              >
                <span>Explore Our Memories</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#letter"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#dcc2c8] bg-white px-7 py-3 text-sm font-medium text-[#2d1f24] transition-colors duration-200 hover:border-[#b84a62] hover:text-[#b84a62] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b84a62] whitespace-nowrap"
              >
                Read My Letter
              </a>
            </div>
          </div>

          {/* Right column: Focal portrait keepsake */}
          <div className="flex lg:col-span-5">
            <button
              type="button"
              onClick={() => onOpenMemoryById('holding-hands')}
              className="polaroid-shadow group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#ebd7dc] bg-white p-3.5 text-left transition-transform duration-500 ease-out hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b84a62]"
              aria-label="Open full-screen photo: Hand in Hand, Always"
            >
              <div className="relative aspect-[4/5] w-full flex-1 overflow-hidden rounded-xl bg-[#f3e6e8]">
                <img
                  src={FEATURED_ASSETS.holdingHands}
                  alt="Sweet imagined childhood portrait of us standing side by side holding hands"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-baseline justify-between gap-4 pt-3.5 pb-1 px-1">
                <p className="font-serif text-xl font-medium italic text-[#2d1f24]">
                  Hand in hand, always
                </p>
                <span className="text-xs text-[#6b535b] whitespace-nowrap shrink-0">
                  Tap to view
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Full-width cinematic distance keepsake banner below the hero split */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-[#ebd7dc] bg-white p-3.5 shadow-[0_20px_50px_-30px_rgba(74,34,46,0.22)] sm:mt-16 sm:p-5">
          <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8">
            <button
              type="button"
              onClick={() => onOpenMemoryById('egypt-india-map')}
              className="group relative overflow-hidden rounded-xl bg-[#efe3cf] md:col-span-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b84a62] cursor-pointer"
              aria-label="Open full-screen photo: India to Egypt map"
            >
              <div className="aspect-[3/2] w-full overflow-hidden">
                <img
                  src={FEATURED_ASSETS.egyptIndiaMap}
                  alt="Vintage map showing a red flight route connecting India and Egypt with a birthday dedication"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </button>

            <div className="px-2 pb-2 md:col-span-5 md:pr-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#b84a62] uppercase">
                <Plane className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Two Cities · One Story</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#2d1f24] sm:text-[34px]">
                Distance is only a chapter, never the ending.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5c454d] sm:text-[15px]">
                From India to Egypt, every conversation, laugh, and late-night dream makes this
                journey worth every single mile. One day that line on the map becomes a real
                flight — and a real beginning.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#6b535b]">
                <span>India</span>
                <span aria-hidden="true">→</span>
                <span>Egypt</span>
                <span aria-hidden="true">·</span>
                <span>2027 &amp; Beyond</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle editorial marquee divider */}
      <div
        aria-hidden="true"
        className="mt-14 overflow-hidden border-y border-[#ebd7dc]/70 bg-white/50 py-3 sm:mt-16"
      >
        <div className="animate-marquee flex w-max items-center gap-8 text-xs tracking-[0.22em] text-[#7a5d66] uppercase">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center gap-8 whitespace-nowrap">
              <span>Our Little World ♡</span>
              <span>·</span>
              <span>Made Especially For Nouran</span>
              <span>·</span>
              <span>Happy New Year 2027</span>
              <span>·</span>
              <span>India to Egypt</span>
              <span>·</span>
              <span>Memories, Dreams &amp; Love</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
