import { FolderOpen, Music2, Pause, Play, Volume2, X } from 'lucide-react';
import { formatAudioTime } from '../utils/gallery';

interface MusicPlayerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  isPlaying: boolean;
  mode: 'music-box' | 'custom-mp3';
  trackName: string;
  volume: number;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onVolumeChange: (value: number) => void;
  onSelectCustomAudio: (file: File) => void;
  onUseMusicBox: () => void;
}

export function MusicPlayerDrawer({
  isOpen,
  onClose,
  isPlaying,
  mode,
  trackName,
  volume,
  currentTime,
  duration,
  onTogglePlay,
  onVolumeChange,
  onSelectCustomAudio,
  onUseMusicBox,
}: MusicPlayerDrawerProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Background music player"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1d1317]/40 p-4 backdrop-blur-xs sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#ebd7dc] bg-[#fffdfa] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#b84a62] uppercase">
              Optional Soundtrack
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[#2d1f24]">
              Our Background Music
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close music player"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#ebd7dc] text-[#5c454d] transition-colors hover:border-[#b84a62] hover:text-[#b84a62]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Now playing info */}
        <div className="mt-5 flex items-center gap-4 rounded-xl border border-[#efe0e4] bg-[#f8ecee]/60 p-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#b84a62] text-white">
            <Music2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-[#2d1f24]">{trackName}</p>
            <p className="text-xs text-[#6b535b]">
              {mode === 'music-box'
                ? isPlaying
                  ? 'Playing gentle lullaby melody'
                  : 'Built-in soft music-box melody'
                : `${formatAudioTime(currentTime)} / ${formatAudioTime(duration)}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#b84a62] text-white transition-colors hover:bg-[#9f3c52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b84a62]"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Volume control */}
        <div className="mt-5 flex items-center gap-3">
          <Volume2 className="h-4 w-4 shrink-0 text-[#6b535b]" aria-hidden="true" />
          <label htmlFor="music-volume" className="sr-only">
            Music volume
          </label>
          <input
            id="music-volume"
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#ebd7dc] accent-[#b84a62]"
          />
          <span className="w-9 text-right text-xs text-[#6b535b] tabular-nums">
            {Math.round(volume * 100)}%
          </span>
        </div>

        {/* Custom song loader */}
        <div className="mt-6 border-t border-[#efe0e4] pt-5">
          <p className="text-xs leading-relaxed text-[#5c454d]">
            Music never autoplays. Play the gentle built-in melody anytime, or pick your own MP3
            file from your device. For GitHub Pages, place your track at{' '}
            <code className="rounded bg-[#f5e6ea] px-1 py-0.5 text-[11px]">
              public/assets/audio/our-song.mp3
            </code>
            .
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#e0c6cc] bg-white px-4 py-2 text-xs font-medium text-[#2d1f24] transition-colors hover:border-[#b84a62] hover:text-[#b84a62]">
              <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Choose MP3 / Audio File</span>
              <input
                type="file"
                accept="audio/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onSelectCustomAudio(file);
                  }
                }}
              />
            </label>

            {mode === 'custom-mp3' && (
              <button
                type="button"
                onClick={onUseMusicBox}
                className="inline-flex min-h-[40px] cursor-pointer items-center rounded-full px-4 py-2 text-xs font-medium text-[#b84a62] transition-colors hover:bg-[#f8ecee]"
              >
                Switch to Music Box
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
