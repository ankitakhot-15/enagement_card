import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ExactReelCard } from './components/ExactReelCard';
import { REEL_ASSETS, REEL_SLIDES } from './data/engagementData';

interface OpeningEnvelopeProps {
  isOpening: boolean;
  prefersReducedMotion: boolean;
  onBegin: () => void;
  onOpened: () => void;
}

function OpeningEnvelope({
  isOpening,
  prefersReducedMotion,
  onBegin,
  onOpened,
}: OpeningEnvelopeProps) {
  const duration = prefersReducedMotion ? 0 : 0.95;

  return (
    <motion.button
      type="button"
      aria-label="Open invitation and start music"
      disabled={isOpening}
      initial={{ opacity: 1, scale: 1, y: 0 }}
      animate={
        isOpening
          ? { opacity: 0, scale: 1.025, y: -14, rotateX: -2 }
          : { opacity: 1, scale: 1, y: 0, rotateX: 0 }
      }
      transition={{
        duration,
        delay: isOpening && !prefersReducedMotion ? 0.22 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={() => {
        if (isOpening) onOpened();
      }}
      onClick={onBegin}
      className="absolute z-40 overflow-hidden rounded-2xl border border-[#E6C978]/70 text-left shadow-[0_30px_90px_-20px_rgba(47,12,20,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1123]"
      style={{
        width: 'min(96vw, calc(96dvh * 9 / 16), 483.75px)',
        height: 'min(96dvh, calc(96vw * 16 / 9), 860px)',
        perspective: 1200,
        backgroundImage:
          'radial-gradient(ellipse at 50% 30%, rgba(245,207,147,0.12), transparent 58%), radial-gradient(ellipse at 8% 18%, rgba(255,244,206,0.08), transparent 24%), radial-gradient(ellipse at 92% 78%, rgba(255,205,178,0.07), transparent 28%), repeating-linear-gradient(45deg, rgba(255,255,255,0.018) 0px, transparent 2px, transparent 12px), linear-gradient(145deg, #390714 0%, #760F2A 38%, #5B081D 72%, #380511 100%)',
      }}
    >
      <div aria-hidden="true" className="absolute inset-3 rounded-xl border border-[#E6C978]/45" />
      <div aria-hidden="true" className="absolute inset-5 rounded-lg border border-[#E6C978]/20" />

      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <g fill="none" stroke="rgba(242,211,154,0.3)" strokeWidth="0.35">
          <path d="M8 26C17 24 22 19 22 10c6 8 6 14 0 19 8-4 14-2 18 2-9 1-15 6-18 15-3-10-8-15-17-20Z" />
          <path d="M92 26C83 24 78 19 78 10c-6 8-6 14 0 19-8-4-14-2-18 2 9 1 15 6 18 15 3-10 8-15 17-20Z" />
          <path d="M8 74c9 2 14 7 14 16 6-8 6-14 0-19 8 4 14 2 18-2-9-1-15-6-18-15-3 10-8 15-17 20Z" />
          <path d="M92 74c-9 2-14 7-14 16-6-8-6-14 0-19-8 4-14 2-18-2 9-1 15-6 18-15 3 10 8 15 17 20Z" />
          <circle cx="22" cy="29" r="1.3" />
          <circle cx="78" cy="29" r="1.3" />
          <circle cx="22" cy="71" r="1.3" />
          <circle cx="78" cy="71" r="1.3" />
        </g>
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M1 1 50 50 99 1M1 99 50 50 99 99"
          fill="none"
          stroke="rgba(226,195,122,0.72)"
          strokeWidth="0.55"
        />
        <path
          d="M4 4 50 50 96 4M4 96 50 50 96 96"
          fill="none"
          stroke="rgba(255,230,173,0.24)"
          strokeWidth="0.3"
        />
      </svg>

      <motion.div
        aria-hidden="true"
        animate={{ rotateX: isOpening ? -165 : 0, opacity: isOpening ? 0 : 1 }}
        transition={{ duration, delay: isOpening && !prefersReducedMotion ? 0.05 : 0, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 top-0 z-20 h-[56%] origin-top"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
          transformStyle: 'preserve-3d',
          backfaceVisibility: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(145deg, rgba(255,232,185,0.12), rgba(255,255,255,0.015) 48%, transparent 52%), linear-gradient(135deg, #94173E, #6A0B27 78%)',
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 100 56"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d="M1 1 50 54 99 1"
            fill="none"
            stroke="rgba(255,224,164,0.34)"
            strokeWidth="0.5"
          />
        </svg>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={
          isOpening
            ? { scale: 0.58, opacity: 0, y: -8 }
            : { scale: 1, opacity: 1, y: 0 }
        }
        transition={{ duration: prefersReducedMotion ? 0 : 0.42, delay: isOpening && !prefersReducedMotion ? 0.14 : 0 }}
        className="absolute left-1/2 top-1/2 z-30 flex aspect-square w-[26%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F0D9A5] bg-gradient-to-br from-[#F7E8C5] via-[#D7B97C] to-[#96713E] p-[2%] shadow-[0_8px_22px_rgba(28,2,10,0.5)]"
      >
        <div className="flex h-full w-full items-center justify-center rounded-full border border-[#8A6536]/60 bg-[radial-gradient(circle_at_35%_28%,#F8E9C9,#C8A56B_80%)] text-[#6C1830]">
          <span className="whitespace-nowrap font-crest text-[clamp(12px,3vw,18px)] italic tracking-tight">
            A <span className="text-[0.7em]">&amp;</span> P
          </span>
        </div>
      </motion.div>

      <div aria-hidden="true" className="absolute bottom-[5%] left-0 right-0 flex flex-col items-center text-center">
        <span className="font-marathi-display text-[clamp(17px,4vw,25px)] tracking-[0.12em] text-[#F0D9A5]/90">
          अक्षय &amp; पूजा
        </span>
        <span className="mt-1 font-marathi-body text-[clamp(10px,2vw,14px)] tracking-[0.16em] text-[#E6C978]/70">
          साखरपुडा समारंभ
        </span>
      </div>
    </motion.button>
  );
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [audioError, setAudioError] = useState(false);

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
    if (!audio) return false;
    audio.volume = 0.72;
    if (!audio.paused) return true;
    try {
      await audio.play();
      setAudioError(false);
      return true;
    } catch {
      setAudioError(true);
      return false;
    }
  }, [clearAudioFade]);

  const startInvitation = useCallback(() => {
    if (hasStarted) return;
    setHasStarted(true);
    void startMusic();
  }, [hasStarted, startMusic]);

  const revealInvitation = useCallback(() => {
    setIsRevealed(true);
    setIsPlaying(true);
  }, []);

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
    const steps = 24;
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

  // Preload couple photos before the visitor opens the invitation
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

    return () => {
      clearAudioFade();
    };
  }, [clearAudioFade]);

  // Advance through all 7 reel slides and close curtains + stop music on completion
  useEffect(() => {
    if (!isRevealed || !isPlaying || isFinished || prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      if (activeIndex >= REEL_SLIDES.length - 1) {
        finishReel();
      } else {
        setActiveIndex((prev) => prev + 1);
      }
    }, currentSlide.durationMs);
    return () => window.clearTimeout(timer);
  }, [activeIndex, currentSlide.durationMs, finishReel, isRevealed, isFinished, isPlaying, prefersReducedMotion]);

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
      if (!isRevealed) return;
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
  }, [handleNext, handlePrev, handleReplay, isRevealed, isFinished, startMusic]);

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
      <main className="relative flex h-full w-full items-center justify-center">
        <ExactReelCard
          activeIndex={activeIndex}
          hasStarted={isRevealed}
          isPlaying={isPlaying}
          isFinished={isFinished}
          onTogglePlay={() => setIsPlaying((prev) => !prev)}
          onPrev={handlePrev}
          onNext={handleNext}
          onReplay={handleReplay}
        />
        {!isRevealed && (
          <OpeningEnvelope
            isOpening={hasStarted}
            prefersReducedMotion={prefersReducedMotion ?? false}
            onBegin={startInvitation}
            onOpened={revealInvitation}
          />
        )}
      </main>
      {audioError && isRevealed && (
        <div
          role="alert"
          className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-lg bg-[#2F1D19]/90 px-4 py-2 text-center text-sm text-white shadow-lg"
        >
          <span>संगीत सुरू झाले नाही.</span>
          <button
            type="button"
            onClick={() => void startMusic()}
            className="font-semibold underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            पुन्हा प्रयत्न करा
          </button>
        </div>
      )}
    </div>
  );
}
