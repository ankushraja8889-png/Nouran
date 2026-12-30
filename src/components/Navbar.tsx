import { useEffect, useState } from 'react';
import { Menu, Music2, Pause, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'memories', label: 'Memories' },
  { id: 'little-things', label: 'Little Things' },
  { id: 'letter', label: 'Letter' },
  { id: 'dreams', label: 'Dreams' },
  { id: 'surprise', label: 'Surprise' },
] as const;

interface NavbarProps {
  isPlayingMusic: boolean;
  onOpenMusic: () => void;
}

export function Navbar({ isPlayingMusic, onOpenMusic }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = link.id;
          }
        }
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#e8d5d9]/90 bg-[#fcf9f6]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#fcf9f6]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#2d1f24] whitespace-nowrap shrink-0 transition-colors hover:text-[#b84a62] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b84a62]"
        >
          Our Little World <span className="text-[#b84a62]">♡</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b84a62] ${
                  isActive ? 'text-[#b84a62]' : 'text-[#5f4750] hover:text-[#2d1f24]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#b84a62] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Music toggle/player) + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenMusic}
            aria-label={isPlayingMusic ? 'Open music player (currently playing)' : 'Open music player'}
            className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b84a62] ${
              isPlayingMusic
                ? 'border-[#b84a62] bg-[#b84a62] text-white hover:bg-[#9f3c52]'
                : 'border-[#e0c6cc] bg-white text-[#2d1f24] hover:border-[#b84a62] hover:text-[#b84a62]'
            }`}
          >
            {isPlayingMusic ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isPlayingMusic ? 'Playing' : 'Music'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e8d5d9] bg-white text-[#2d1f24] transition-colors hover:border-[#b84a62] hover:text-[#b84a62] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down nav drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#e8d5d9] bg-[#fcf9f6] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium text-[#2d1f24] transition-colors hover:bg-[#f8ecee] hover:text-[#b84a62]"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-[#b84a62]">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
