import { useEffect, useRef, useState } from 'react';
import { Film, FolderOpen, Heart, Maximize2, Pause, Play, RotateCcw } from 'lucide-react';
import { MEMORY_ITEMS, VIDEO_PLACEHOLDERS } from '../data/memories';
import { useReveal } from '../hooks/useReveal';
import {
  countMemoriesByCategory,
  filterMemories,
  getImageTransformStyle,
  type GallerySectionTab,
  type MemoryItem,
  type VideoMemoryItem,
} from '../utils/gallery';

const TABS: ReadonlyArray<{ id: GallerySectionTab; label: string }> = [
  { id: 'all', label: 'All Photos' },
  { id: 'together', label: 'Together' },
  { id: 'nouran', label: 'Nouran' },
  { id: 'me', label: 'From Me' },
  { id: 'keepsakes', label: 'Keepsakes' },
  { id: 'videos', label: 'Videos' },
];

interface MemoriesSectionProps {
  onOpenLightbox: (items: readonly MemoryItem[], index: number) => void;
}

export function MemoriesSection({ onOpenLightbox }: MemoriesSectionProps) {
  const [activeTab, setActiveTab] = useState<GallerySectionTab>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [sectionRef, isVisible] = useReveal<HTMLElement>(0.08);

  const counts = countMemoriesByCategory(MEMORY_ITEMS);
  const filteredPhotos =
    activeTab === 'videos' ? [] : filterMemories(MEMORY_ITEMS, activeTab);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="memories"
      ref={sectionRef}
      className={`reveal-section relative z-10 py-20 sm:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#b84a62] uppercase">
              01. Our Memories
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,4vw,3.1rem)] leading-tight font-medium text-[#2d1f24]">
              Polaroids &amp; quiet moments
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5c454d] sm:text-[15px]">
              Every photograph we keep carries a smile, a joke, or a wish for the days ahead. Tap
              any photo to view it full screen.
            </p>
          </div>

          <p className="text-xs text-[#6b535b] tabular-nums whitespace-nowrap">
            {MEMORY_ITEMS.length} photographs · {VIDEO_PLACEHOLDERS.length} video slots
          </p>
        </div>

        {/* Interactive filter bar (functional buttons) */}
        <div
          role="tablist"
          aria-label="Filter memories"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#ead8dc] pb-5"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            const count =
              tab.id === 'videos' ? VIDEO_PLACEHOLDERS.length : counts[tab.id];
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b84a62] ${
                  isSelected
                    ? 'bg-[#b84a62] text-white shadow-[0_8px_18px_-8px_rgba(184,74,98,0.65)]'
                    : 'bg-[#f8ecee]/75 text-[#5c454d] hover:bg-[#f2dde2] hover:text-[#2d1f24]'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`tabular-nums ${isSelected ? 'text-white/85' : 'text-[#846972]'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Photo Polaroid Grid */}
        {activeTab !== 'videos' && (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((item, idx) => {
              const imageTransform = getImageTransformStyle(item);
              const isLandscapeFeatured = item.id === 'egypt-india-map' && activeTab === 'all';
              const hasError = failedImages[item.id];

              return (
                <article
                  key={item.id}
                  className={isLandscapeFeatured ? 'sm:col-span-2 lg:col-span-2' : ''}
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(filteredPhotos, idx)}
                    className={`polaroid-shadow group flex h-full w-full cursor-pointer flex-col rounded-xl border border-[#eedde0] bg-white p-3.5 pb-5 text-left transition-all duration-300 ease-out hover:z-10 hover:rotate-0 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b84a62] ${item.tiltClass}`}
                    aria-label={`Open full-screen photo: ${item.title}`}
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-lg bg-[#f4e8ea] ${
                        isLandscapeFeatured ? 'aspect-[3/2] lg:aspect-auto lg:min-h-[340px] lg:flex-1' : item.aspectClass
                      }`}
                    >
                      {hasError ? (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#f8ecee] to-[#f1e1d4] p-6 text-center">
                          <Heart className="h-7 w-7 text-[#b84a62]/70" aria-hidden="true" />
                          <p className="mt-3 font-serif text-lg text-[#2d1f24]">{item.title}</p>
                        </div>
                      ) : (
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => handleImageError(item.id)}
                          style={imageTransform ? { transform: imageTransform } : undefined}
                          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${item.objectPositionClass} ${
                            imageTransform ? '' : 'group-hover:scale-[1.035]'
                          }`}
                        />
                      )}

                      {/* Subtle zoom affordance on hover */}
                      <span
                        aria-hidden="true"
                        className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#2d1f24]/65 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    {/* Polaroid handwritten-style caption area */}
                    <div className="flex flex-1 flex-col pt-4 px-1">
                      <p className="text-[11px] font-medium tracking-[0.1em] text-[#80636c]">
                        {item.momentLabel}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-medium leading-snug text-[#2d1f24]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5c454d]">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}

        {/* Video Memories Shelf (always visible when Videos tab selected, or neatly below All Photos) */}
        {(activeTab === 'all' || activeTab === 'videos') && (
          <div className={activeTab === 'all' ? 'mt-20 border-t border-[#ead8dc] pt-14' : 'mt-10'}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#b84a62] uppercase">
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Video Keepsakes</span>
                </div>
                <h3 className="mt-2 font-serif text-3xl font-medium text-[#2d1f24]">
                  Add our favorite video clips
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5c454d]">
                  Designed for H.264 MP4 videos with AAC audio and native Android/iOS{' '}
                  <span className="font-medium text-[#2d1f24]">playsinline</span> controls (never
                  autoplayed). Preview any MP4 directly from your device right now, or drop your
                  files into <code className="rounded bg-[#f5e6ea] px-1.5 py-0.5 text-xs">public/assets/videos/</code>.
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
              {VIDEO_PLACEHOLDERS.map((video) => (
                <VideoMemoryCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

interface VideoMemoryCardProps {
  video: VideoMemoryItem;
}

function VideoMemoryCard({ video }: VideoMemoryCardProps) {
  const [localUrl, setLocalUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (localUrl) {
        URL.revokeObjectURL(localUrl);
      }
    };
  }, [localUrl]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (localUrl) {
      URL.revokeObjectURL(localUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setLocalUrl(nextUrl);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) {
      return;
    }
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  };

  const clearLocalVideo = () => {
    if (localUrl) {
      URL.revokeObjectURL(localUrl);
    }
    setLocalUrl(null);
    setIsPlaying(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <article className="polaroid-shadow flex flex-col overflow-hidden rounded-2xl border border-[#eedde0] bg-white p-3.5 pb-5">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#2a1d22]">
        {localUrl ? (
          <video
            ref={videoRef}
            src={localUrl}
            poster={video.posterSrc}
            controls
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            className="h-full w-full object-contain bg-[#1c1216]"
          />
        ) : (
          <>
            <img
              src={video.posterSrc}
              alt={`${video.title} poster thumbnail`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24151b]/82 via-[#24151b]/35 to-[#24151b]/15" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center text-white">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-white/92 text-[#b84a62] shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                aria-label={`Choose a video file to preview for ${video.title}`}
              >
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </button>
              <p className="mt-3 text-xs font-medium tracking-[0.12em] text-white/90 uppercase">
                {video.durationHint}
              </p>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4 px-1">
        <p className="text-[11px] font-medium tracking-[0.08em] text-[#80636c]">
          {video.placeholderPath}
        </p>
        <h4 className="mt-1 font-serif text-2xl font-medium text-[#2d1f24]">{video.title}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5c454d]">{video.caption}</p>

        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/*"
          onChange={handleFileChange}
          className="sr-only"
          aria-label={`Upload MP4 video for ${video.title}`}
        />

        <div className="mt-4 flex flex-wrap items-center gap-2.5 pt-1">
          {localUrl ? (
            <>
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-[#b84a62] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#9f3c52]"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                )}
                <span>{isPlaying ? 'Pause Video' : 'Play Video'}</span>
              </button>
              <button
                type="button"
                onClick={clearLocalVideo}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#e3cbd0] bg-white px-4 py-2 text-xs font-medium text-[#5c454d] transition-colors hover:border-[#b84a62] hover:text-[#b84a62]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Slot</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#e0c6cc] bg-[#fcf9f6] px-4 py-2 text-xs font-medium text-[#2d1f24] transition-colors hover:border-[#b84a62] hover:bg-white hover:text-[#b84a62]"
            >
              <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview Local MP4</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
