import { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { DreamsSection } from './components/DreamsSection';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { HeroSection } from './components/HeroSection';
import { LetterSection } from './components/LetterSection';
import { Lightbox } from './components/Lightbox';
import { LittleThingsSection } from './components/LittleThingsSection';
import { MemoriesSection } from './components/MemoriesSection';
import { MusicPlayerDrawer } from './components/MusicPlayerDrawer';
import { Navbar } from './components/Navbar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { MEMORY_ITEMS } from './data/memories';
import { wrapIndex, type MemoryItem } from './utils/gallery';
import { RomanticMusicBox } from './utils/musicBox';

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [hasEntered, setHasEntered] = useState<boolean>(shouldAutostart);
  const [isExitingWelcome, setIsExitingWelcome] = useState(false);

  // Lightbox state
  const [lightboxItems, setLightboxItems] = useState<readonly MemoryItem[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Optional music player state (strictly never autoplays)
  const [musicOpen, setMusicOpen] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [musicMode, setMusicMode] = useState<'music-box' | 'custom-mp3'>('music-box');
  const [trackName, setTrackName] = useState('Midnight Music Box (Built-in)');
  const [volume, setVolume] = useState(0.35);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [customAudioUrl, setCustomAudioUrl] = useState<string | null>(null);

  const musicBoxRef = useRef<RomanticMusicBox | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const engine = new RomanticMusicBox();
    engine.setVolume(volume);
    musicBoxRef.current = engine;
    return () => {
      engine.dispose();
      musicBoxRef.current = null;
    };
    // Initialize once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      if (customAudioUrl) {
        URL.revokeObjectURL(customAudioUrl);
      }
    };
  }, [customAudioUrl]);

  useEffect(() => {
    musicBoxRef.current?.setVolume(volume);
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleEnter = useCallback(() => {
    setIsExitingWelcome(true);
    window.setTimeout(() => {
      setHasEntered(true);
      setIsExitingWelcome(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 520);
  }, []);

  const handleReturnToEnvelope = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHasEntered(false);
    setIsExitingWelcome(false);
  }, []);

  const handleOpenLightbox = useCallback((items: readonly MemoryItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  }, []);

  const handleOpenMemoryById = useCallback((id: string) => {
    const idx = MEMORY_ITEMS.findIndex((item) => item.id === id);
    if (idx >= 0) {
      setLightboxItems(MEMORY_ITEMS);
      setLightboxIndex(idx);
    }
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxItems(null);
  }, []);

  const handleNavigateLightbox = useCallback((delta: number) => {
    setLightboxItems((currentItems) => {
      if (!currentItems || currentItems.length === 0) {
        return currentItems;
      }
      setLightboxIndex((prev) => wrapIndex(prev, delta, currentItems.length));
      return currentItems;
    });
  }, []);

  const stopAllAudio = useCallback(() => {
    musicBoxRef.current?.stop();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlayingMusic(false);
  }, []);

  const handleTogglePlayMusic = useCallback(async () => {
    if (isPlayingMusic) {
      stopAllAudio();
      return;
    }

    if (musicMode === 'custom-mp3' && audioRef.current && customAudioUrl) {
      audioRef.current.volume = volume;
      await audioRef.current.play();
      setIsPlayingMusic(true);
      return;
    }

    await musicBoxRef.current?.start();
    setIsPlayingMusic(true);
  }, [customAudioUrl, isPlayingMusic, musicMode, stopAllAudio, volume]);

  const handleSelectCustomAudio = useCallback(
    (file: File) => {
      stopAllAudio();
      if (customAudioUrl) {
        URL.revokeObjectURL(customAudioUrl);
      }
      const url = URL.createObjectURL(file);
      setCustomAudioUrl(url);
      setMusicMode('custom-mp3');
      setTrackName(file.name.replace(/\.[^/.]+$/, ''));
      setAudioTime(0);
      setAudioDuration(0);
    },
    [customAudioUrl, stopAllAudio],
  );

  const handleUseMusicBox = useCallback(() => {
    stopAllAudio();
    setMusicMode('music-box');
    setTrackName('Midnight Music Box (Built-in)');
    setAudioTime(0);
    setAudioDuration(0);
  }, [stopAllAudio]);

  return (
    <div className="relative min-h-dvh bg-[#fcf9f6] text-[#2d1f24]">
      <AmbientBackdrop variant={hasEntered ? 'main' : 'welcome'} />

      {/* Hidden HTML5 audio element for user-provided MP3 playback */}
      {customAudioUrl && (
        <audio
          ref={audioRef}
          src={customAudioUrl}
          loop
          preload="metadata"
          onTimeUpdate={(e) => setAudioTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration)}
          onEnded={() => setIsPlayingMusic(false)}
        />
      )}

      {/* Separate Welcome / Entry Screen — never auto-skipped */}
      {!hasEntered && (
        <WelcomeScreen onEnter={handleEnter} isExiting={isExitingWelcome} />
      )}

      {/* Main Experience */}
      {hasEntered && (
        <div className="animate-fade-in-up relative z-10 flex min-h-dvh flex-col">
          <Navbar
            isPlayingMusic={isPlayingMusic}
            onOpenMusic={() => setMusicOpen(true)}
          />

          <main className="flex-1">
            <HeroSection onOpenMemoryById={handleOpenMemoryById} />
            <MemoriesSection onOpenLightbox={handleOpenLightbox} />
            <LittleThingsSection onOpenMemoryById={handleOpenMemoryById} />
            <LetterSection />
            <DreamsSection />
            <FinalSurpriseSection onReturnToEnvelope={handleReturnToEnvelope} />
          </main>
        </div>
      )}

      {/* Full-screen Photo Lightbox */}
      {lightboxItems && (
        <Lightbox
          items={lightboxItems}
          currentIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onNavigate={handleNavigateLightbox}
        />
      )}

      {/* Optional Music Player Modal */}
      <MusicPlayerDrawer
        isOpen={musicOpen}
        onClose={() => setMusicOpen(false)}
        isPlaying={isPlayingMusic}
        mode={musicMode}
        trackName={trackName}
        volume={volume}
        currentTime={audioTime}
        duration={audioDuration}
        onTogglePlay={() => void handleTogglePlayMusic()}
        onVolumeChange={setVolume}
        onSelectCustomAudio={handleSelectCustomAudio}
        onUseMusicBox={handleUseMusicBox}
      />
    </div>
  );
}
