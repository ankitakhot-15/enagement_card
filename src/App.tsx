import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ExactReelCard } from './components/ExactReelCard';
import { REEL_ASSETS, REEL_SLIDES } from './data/engagementData';

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFinished, setIsFinished] = useState(false);
  const isFinishedRef = useRef(false);

  isFinishedRef.current = isFinished;

  const currentSlide = REEL_SLIDES[activeIndex];

  const clearAudioFade = useCallback(() => {
    if (fadeIntervalRef.current !== null) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  const startMusic = useCallback(async () => {
    clearAudioFade();
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.72;
    if (!audio.paused) return;
    try {
      await audio.play();
    } catch {
      // Browser blocked unmuted autoplay before first interaction; gesture listener will unlock
    }
  }, [clearAudioFade]);

  const stopMusic = useCallback(() => {
    clearAudioFade();
    const audio = audioRef.current;
    if (!audio) return;

    if (prefersReducedMotion || audio.paused) {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = 0.72;
      return;
    }

    const stepMs = 45;
    const steps = 12;
    const stepDelta = audio.volume / steps;

    fadeIntervalRef.current = window.setInterval(() => {
      if (!audioRef.current) {
        clearAudioFade();
        return;
      }
      const nextVolume = Math.max(0, audioRef.current.volume - stepDelta);
      audioRef.current.volume = nextVolume;
      if (nextVolume <= 0.02) {
        clearAudioFade();
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current.volume = 0.72;
      }
    }, stepMs);
  }, [clearAudioFade, prefersReducedMotion]);

  const finishReel = useCallback(() => {
    setIsFinished(true);
    setIsPlaying(false);
    stopMusic();
  }, [stopMusic]);

  const handleReplay = useCallback(() => {
    clearAudioFade();
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.volume = 0.72;
    }
    setActiveIndex(0);
    setIsFinished(false);
    setIsPlaying(true);
    void startMusic();
  }, [clearAudioFade, startMusic]);

  // Preload couple photos & auto-play background music once on mount
  useEffect(() => {
    [
      REEL_ASSETS.couplePhoto1,
      REEL_ASSETS.couplePhoto2,
      REEL_ASSETS.couplePhoto3,
      REEL_ASSETS.couplePhoto4,
    ].forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    void startMusic();

    const unlockOnGesture = () => {
      if (!isFinishedRef.current) {
        void startMusic();
      }
    };

    window.addEventListener('pointerdown', unlockOnGesture, { once: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      clearAudioFade();
    };
  }, [clearAudioFade, startMusic]);

  // Advance through all 7 reel slides and close curtains + stop music on completion
  useEffect(() => {
    if (!isPlaying || isFinished || prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      if (activeIndex >= REEL_SLIDES.length - 1) {
        finishReel();
      } else {
        setActiveIndex((prev) => prev + 1);
      }
    }, currentSlide.durationMs);
    return () => window.clearTimeout(timer);
  }, [activeIndex, currentSlide.durationMs, finishReel, isFinished, isPlaying, prefersReducedMotion]);

  const handlePrev = useCallback(() => {
    if (isFinished) {
      setIsFinished(false);
      setIsPlaying(true);
      void startMusic();
      return;
    }
    setActiveIndex((prev) => Math.max(0, prev - 1));
  }, [isFinished, startMusic]);

  const handleNext = useCallback(() => {
    if (isFinished) return;
    if (activeIndex >= REEL_SLIDES.length - 1) {
      finishReel();
    } else {
      setActiveIndex((prev) => prev + 1);
    }
  }, [activeIndex, finishReel, isFinished]);

  // Keyboard navigation & mute shortcut on laptop / PC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        if (isFinished) {
          handleReplay();
        } else {
          setIsPlaying((prev) => !prev);
        }
      } else if (e.key.toLowerCase() === 'm' && audioRef.current && !isFinished) {
        if (audioRef.current.paused) {
          void startMusic();
        } else {
          audioRef.current.pause();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, handleReplay, isFinished, startMusic]);

  return (
    <div className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5EFE6] via-[#EFE6DA] to-[#EAE0D2]">
      {/* Background song: Julun Yeti Reshimgaathi */}
      <audio
        ref={audioRef}
        src={REEL_ASSETS.backgroundAudio}
        loop
        preload="auto"
        playsInline
      />

      {/* Pure centered 9:16 Reel Engagement Card across Mobile, Tablet, Laptop & PC */}
      <main className="flex h-full w-full items-center justify-center">
        <ExactReelCard
          activeIndex={activeIndex}
          isPlaying={isPlaying}
          isFinished={isFinished}
          onTogglePlay={() => setIsPlaying((prev) => !prev)}
          onPrev={handlePrev}
          onNext={handleNext}
          onReplay={handleReplay}
        />
      </main>
    </div>
  );
}
