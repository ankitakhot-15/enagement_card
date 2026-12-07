import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { ENGAGEMENT_DATA, REEL_ASSETS, REEL_SLIDES } from '../data/engagementData';
import { DriftingRosePetals } from './DriftingRosePetals';
import {
  GoldDiamondDivider,
  GoldHeartDivider,
  MonogramWreath,
} from './ReelIllustrations';

type MaskPreset = 'none' | 'horizontalMist' | 'softBottom' | 'centerSofa' | 'swingTopFade';

const MASK_STYLES: Record<MaskPreset, React.CSSProperties | undefined> = {
  none: undefined,
  horizontalMist: {
    WebkitMaskImage:
      'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 14%, #000 24%, #000 76%, rgba(0,0,0,0.85) 86%, transparent 100%)',
    maskImage:
      'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 14%, #000 24%, #000 76%, rgba(0,0,0,0.85) 86%, transparent 100%)',
  },
  softBottom: {
    WebkitMaskImage:
      'linear-gradient(180deg, #000 0%, #000 84%, rgba(0,0,0,0.5) 94%, transparent 100%)',
    maskImage:
      'linear-gradient(180deg, #000 0%, #000 84%, rgba(0,0,0,0.5) 94%, transparent 100%)',
  },
  centerSofa: {
    WebkitMaskImage:
      'radial-gradient(ellipse 64% 72% at 50% 52%, #000 54%, rgba(0,0,0,0.55) 74%, transparent 94%)',
    maskImage:
      'radial-gradient(ellipse 64% 72% at 50% 52%, #000 54%, rgba(0,0,0,0.55) 74%, transparent 94%)',
  },
  swingTopFade: {
    WebkitMaskImage:
      'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.75) 12%, #000 22%, #000 88%, transparent 100%)',
    maskImage:
      'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.75) 12%, #000 22%, #000 88%, transparent 100%)',
  },
};

interface BlendedIllustrationProps {
  src: string;
  alt: string;
  mask?: MaskPreset;
  className?: string;
}

function BlendedIllustration({
  src,
  alt,
  mask = 'none',
  className = '',
}: BlendedIllustrationProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={MASK_STYLES[mask]}
      className={`select-none pointer-events-none ${className}`}
    />
  );
}

interface AnimatedPortraitProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  sway?: boolean;
}

function AnimatedPortrait({
  children,
  delay = 0.2,
  className = '',
  sway = true,
}: AnimatedPortraitProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.93 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      <motion.div
        animate={
          sway
            ? {
                y: [0, -3.5, 0],
                rotate: [-0.35, 0.35, -0.35],
              }
            : undefined
        }
        transition={
          sway
            ? {
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            : undefined
        }
        className="flex h-full w-full items-center justify-center"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface InkWipeTextProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

function InkWipeText({ children, delay = 0.15, className = '' }: InkWipeTextProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.2 }}
      animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
      transition={{ duration: 1.0, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type ArchRevealType = 'iris' | 'centerCurtain' | 'silkWipe' | 'risingBloom';
type KenBurnsType = 'zoomIn' | 'panRight' | 'zoomOut' | 'floatUp';

interface CoupleArchMomentSlideProps {
  src: string;
  alt: string;
  kicker: string;
  title: string;
  cropClassName: string;
  reveal: ArchRevealType;
  kenBurns: KenBurnsType;
  divider: 'diamond' | 'heart';
}

const ARCH_REVEAL_VARIANTS: Record<
  ArchRevealType,
  { initial: Record<string, string | number>; animate: Record<string, string | number> }
> = {
  iris: {
    initial: { clipPath: 'inset(14% 22% 14% 22% round 48% 48% 14% 14%)', opacity: 0.25, scale: 0.94 },
    animate: { clipPath: 'inset(0% 0% 0% 0% round 48% 48% 14% 14%)', opacity: 1, scale: 1 },
  },
  centerCurtain: {
    initial: { clipPath: 'inset(0% 48% 0% 48%)', opacity: 0.35, scale: 0.97 },
    animate: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 },
  },
  silkWipe: {
    initial: { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.3, scale: 0.98 },
    animate: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 },
  },
  risingBloom: {
    initial: { clipPath: 'inset(26% 0% 0% 0%)', opacity: 0.25, y: 14 },
    animate: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 },
  },
};

const KEN_BURNS_MOTION: Record<
  KenBurnsType,
  { initial: { scale: number; x?: number; y?: number }; animate: { scale: number; x?: number; y?: number } }
> = {
  zoomIn: {
    initial: { scale: 1.0, y: 2 },
    animate: { scale: 1.08, y: -3 },
  },
  panRight: {
    initial: { scale: 1.04, x: -5 },
    animate: { scale: 1.07, x: 5 },
  },
  zoomOut: {
    initial: { scale: 1.08, y: -2 },
    animate: { scale: 1.0, y: 2 },
  },
  floatUp: {
    initial: { scale: 1.01, y: 5 },
    animate: { scale: 1.07, y: -4 },
  },
};

function CoupleArchMomentSlide({
  src,
  alt,
  kicker,
  title,
  cropClassName,
  reveal,
  kenBurns,
  divider,
}: CoupleArchMomentSlideProps) {
  const prefersReducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  const revealMotion = ARCH_REVEAL_VARIANTS[reveal];
  const kbMotion = KEN_BURNS_MOTION[kenBurns];

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55 }}
      className="flex h-full w-full flex-col items-center justify-between py-[1%]"
    >
      <InkWipeText delay={0.1}>
        <p className="font-marathi-body text-[3.5cqw] font-semibold tracking-wide text-[#8A1123]">
          {kicker}
        </p>
      </InkWipeText>

      {/* Ornate Double-Gold Mughal Arch Portrait Frame */}
      <motion.div
        initial={prefersReducedMotion ? false : revealMotion.initial}
        animate={prefersReducedMotion ? { opacity: 1 } : revealMotion.animate}
        transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-[60%] w-[78%] items-center justify-center rounded-t-[48%_36%] rounded-b-[14%] border-[1.5px] border-[#C99B42]/80 bg-gradient-to-b from-[#FBF6EC]/90 via-[#FFFDF9]/90 to-[#F3E7D4]/90 p-[1.4cqw] shadow-[0_14px_34px_-10px_rgba(104,48,38,0.28)]"
      >
        <div className="relative h-full w-full overflow-hidden rounded-t-[48%_36%] rounded-b-[12%] border border-[#DFBE76]/75 bg-[#F5EDE0]">
          {failed ? (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#FAF3E6] to-[#EFE2CE] p-[6%] text-center">
              <GoldHeartDivider className="mb-[3cqw]" />
              <p className="font-crest text-[7cqw] italic text-[#8A1123]">
                P &amp; A
              </p>
            </div>
          ) : (
            <motion.div
              initial={prefersReducedMotion ? false : kbMotion.initial}
              animate={prefersReducedMotion ? undefined : kbMotion.animate}
              transition={{ duration: 3.6, ease: 'easeOut' }}
              className="h-full w-full"
            >
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                onError={() => setFailed(true)}
                className={cropClassName}
              />
            </motion.div>
          )}

          {/* Soft luminous inner rim so portrait melts naturally into the ivory marble arch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-t-[48%_36%] rounded-b-[12%] shadow-[inset_0_0_22px_rgba(255,248,236,0.52)]"
          />

          {/* Subtle Diagonal Golden Light Sweep on Entry */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-130%', opacity: 0.85 }}
              animate={{ x: '150%', opacity: 0 }}
              transition={{ duration: 1.35, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 w-[65%]"
              style={{
                background:
                  'linear-gradient(115deg, transparent 20%, rgba(255,244,214,0.42) 50%, transparent 80%)',
              }}
            />
          )}
        </div>
      </motion.div>

      <div className="w-full space-y-[1cqw]">
        {divider === 'heart' ? <GoldHeartDivider /> : <GoldDiamondDivider />}

        <InkWipeText delay={0.28}>
          <p className="font-marathi-display text-[5.1cqw] leading-snug text-[#8A1123]">
            {title}
          </p>
          <p className="mt-[0.3cqw] font-marathi-body text-[3cqw] font-medium text-[#5A3E36]">
            {ENGAGEMENT_DATA.bride.firstMarathi} &amp; {ENGAGEMENT_DATA.groom.firstMarathi}
          </p>
        </InkWipeText>
      </div>
    </motion.div>
  );
}

interface ExactReelCardProps {
  activeIndex: number;
  isPlaying: boolean;
  isFinished: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onReplay: () => void;
}

export function ExactReelCard({
  activeIndex,
  isPlaying,
  isFinished,
  onTogglePlay,
  onPrev,
  onNext,
  onReplay,
}: ExactReelCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [archFailed, setArchFailed] = useState(false);
  const currentSlide = REEL_SLIDES[activeIndex];

  return (
    <div
      style={{
        containerType: 'size',
        width: 'min(96vw, calc(96dvh * 9 / 16), 483.75px)',
        height: 'min(96dvh, calc(96vw * 16 / 9), 860px)',
      }}
      className="relative mx-auto overflow-hidden sm:rounded-2xl bg-[#FFFFFF] shadow-[0_24px_64px_-12px_rgba(62,36,28,0.28)] select-none"
    >
      {/* Fixed Carved Marble Scalloped Arch & Lotus Frame */}
      {archFailed ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2] via-[#FFFFFF] to-[#EFE4D6]"
        />
      ) : (
        <img
          src={REEL_ASSETS.archFrame}
          alt="Carved cream marble scalloped arch frame with floral vines and pink lotuses"
          referrerPolicy="no-referrer"
          onError={() => setArchFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Luminous pure-white inner arch glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 54% 58% at 50% 49%, rgba(255,255,255,0.96) 52%, rgba(255,255,255,0.72) 74%, rgba(255,255,255,0) 95%)',
        }}
      />

      {/* Subtle Soft-Focus Floating Pink Rose Petals */}
      <DriftingRosePetals active={isPlaying && !isFinished} />

      {/* Clean Invisible Tap Zones: Left (Prev), Center (Play/Pause), Right (Next) */}
      {!isFinished && (
        <>
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous slide"
            className="absolute inset-y-0 left-0 z-10 w-[24%] cursor-pointer focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
            className="absolute inset-y-0 left-[24%] z-10 w-[52%] cursor-pointer focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={onNext}
            aria-label="Next slide"
            className="absolute inset-y-0 right-0 z-10 w-[24%] cursor-pointer focus-visible:outline-none"
          />
        </>
      )}

      {/* Inner Arch Content Safe Area — Fluid Container-Relative Proportions for All Screen Sizes */}
      <div className="pointer-events-none relative z-20 flex h-full flex-col items-center justify-between px-[19%] pt-[22.5%] pb-[22.5%] text-center">
        <AnimatePresence mode="wait">
          {/* SLIDE 1: साखरपुडा समारंभ */}
          {currentSlide.id === 'title' && (
            <motion.div
              key="slide-title"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex h-full w-full flex-col items-center justify-between py-[2%]"
            >
              <AnimatedPortrait delay={0.12} className="flex h-[28%] w-[88%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.slide1Hands}
                  mask="horizontalMist"
                  alt="Bride and groom hands exchanging engagement ring"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>

              <InkWipeText delay={0.25} className="my-auto">
                <h1 className="font-marathi-display text-[11.2cqw] leading-[1.08] text-[#8A1123]">
                  साखरपुडा
                </h1>
                <p className="mt-[0.5cqw] font-marathi-display text-[8.8cqw] leading-tight text-[#8A1123]">
                  समारंभ
                </p>
              </InkWipeText>

              <AnimatedPortrait delay={0.38} sway={false} className="flex h-[24%] w-[78%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.iconRingsJasmine}
                  alt="Gold engagement rings resting on white jasmine blossoms"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>
            </motion.div>
          )}

          {/* SLIDE 2: श्री गणेशाय नमः + Lord Ganesha + Vakratunda Shloka */}
          {currentSlide.id === 'ganesha' && (
            <motion.div
              key="slide-ganesha"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex h-full w-full flex-col items-center justify-between py-[2%]"
            >
              <InkWipeText delay={0.12}>
                <p className="font-marathi-body text-[4.8cqw] font-semibold tracking-wide text-[#8A1123]">
                  || श्री गणेशाय नमः ||
                </p>
              </InkWipeText>

              <AnimatedPortrait delay={0.18} className="my-auto flex h-[54%] w-[82%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.slide2Ganesha}
                  alt="Lord Ganesha auspicious illustration"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.36 }}
                className="flex items-center justify-center gap-[2cqw] text-[#2F1D19]"
              >
                <span aria-hidden="true" className="text-[4.5cqw] font-light text-[#4A332D]">
                  ||
                </span>
                <p className="font-marathi-body text-[3cqw] leading-[1.6] font-medium">
                  वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः
                  <br />
                  निर्विघ्नं कुरुमे देवो सर्वकार्येषु सर्वदा
                </p>
                <span aria-hidden="true" className="text-[4.5cqw] font-light text-[#4A332D]">
                  ||
                </span>
              </motion.div>
            </motion.div>
          )}

          {/* SLIDE 3: सस्नेह निमंत्रण — पूजा & अक्षय + Gold Rings + Couple Sofa */}
          {currentSlide.id === 'invite' && (
            <motion.div
              key="slide-invite"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex h-full w-full flex-col items-center justify-between"
            >
              <AnimatedPortrait delay={0.08} sway={false} className="flex h-[15%] w-[36%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.iconNamaskar}
                  mask="softBottom"
                  alt="Mehndi-adorned Namaskar hands with golden bangles"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>

              <InkWipeText delay={0.14} className="w-full">
                <p className="marathi-gold-text font-marathi-display text-[5cqw] leading-tight">
                  सस्नेह
                </p>
                <p className="marathi-gold-text pl-[10cqw] font-marathi-display text-[5cqw] leading-tight">
                  निमंत्रण
                </p>
              </InkWipeText>

              <div className="relative w-full px-[2%]">
                <InkWipeText delay={0.24} className="pl-[4%] text-left">
                  <span className="font-marathi-display text-[8.4cqw] leading-none text-[#8A1123]">
                    {ENGAGEMENT_DATA.bride.firstMarathi}
                  </span>
                </InkWipeText>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.28 }}
                  className="mx-auto -my-[2cqw] flex h-[11cqw] w-[28%] items-center justify-center"
                >
                  <BlendedIllustration
                    src={REEL_ASSETS.iconGoldRings}
                    alt="Interlocking gold engagement rings"
                    className="max-h-full w-auto max-w-full object-contain"
                  />
                </motion.div>

                <InkWipeText delay={0.36} className="pr-[4%] text-right">
                  <span className="font-marathi-display text-[8.4cqw] leading-none text-[#8A1123]">
                    {ENGAGEMENT_DATA.groom.firstMarathi}
                  </span>
                </InkWipeText>
              </div>

              <InkWipeText delay={0.44}>
                <p className="-mb-[0.8cqw] pl-[1cqw] text-left font-marathi-body text-[2.8cqw] font-semibold text-[#8A1123]">
                  यांचा
                </p>
                <p className="font-marathi-display text-[7.6cqw] leading-none text-[#8A1123]">
                  साखरपुडा
                </p>
                <p className="font-marathi-body text-[3.8cqw] font-semibold text-[#8A1123]">
                  समारंभ
                </p>
              </InkWipeText>

              <AnimatedPortrait delay={0.34} className="flex h-[32%] w-[92%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.slide3CoupleSofa}
                  mask="softBottom"
                  alt="Illustrated bride and groom exchanging engagement ring on floral sofa"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>
            </motion.div>
          )}

          {/* SLIDE 4: वधू-वर परिचय — चि. सौ. कां. पूजा जाधव & चि. अक्षय पाटील */}
          {currentSlide.id === 'couple' && (
            <motion.div
              key="slide-couple"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex h-full w-full flex-col items-center justify-between"
            >
              <AnimatedPortrait delay={0.08} sway={false} className="flex h-[18%] w-[52%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.iconDovesRings}
                  alt="Two white doves carrying gold engagement rings"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>

              <InkWipeText delay={0.18} className="w-full">
                <p className="font-marathi-display text-[7.2cqw] leading-tight text-[#8A1123]">
                  <span className="mr-[1.5cqw] font-marathi-body text-[3.4cqw] font-semibold">
                    चि. सौ. कां.
                  </span>
                  {ENGAGEMENT_DATA.bride.fullMarathi}
                </p>
                <p className="mt-[0.5cqw] font-marathi-body text-[2.9cqw] font-medium text-[#4A3832]">
                  {ENGAGEMENT_DATA.bride.familyMarathi}
                </p>
              </InkWipeText>

              <GoldDiamondDivider />

              <InkWipeText delay={0.32} className="w-full">
                <p className="font-marathi-display text-[7.2cqw] leading-tight text-[#8A1123]">
                  <span className="mr-[1.5cqw] font-marathi-body text-[3.4cqw] font-semibold">
                    चि.
                  </span>
                  {ENGAGEMENT_DATA.groom.fullMarathi}
                </p>
                <p className="mt-[0.5cqw] font-marathi-body text-[2.9cqw] font-medium text-[#4A3832]">
                  {ENGAGEMENT_DATA.groom.familyMarathi}
                </p>
              </InkWipeText>

              <AnimatedPortrait delay={0.34} className="flex h-[32%] w-[80%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.slide4CoupleStanding}
                  mask="softBottom"
                  alt="Smiling Indian bride in pastel sage gown and groom in ivory sherwani standing together"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>
            </motion.div>
          )}

          {/* SLIDE 5: Couple Photo Moment I */}
          {currentSlide.id === 'moment-1' && (
            <CoupleArchMomentSlide
              key="slide-moment-1"
              src={REEL_ASSETS.couplePhoto1}
              alt="Smiling couple Pooja and Akshay in pastel pink lehenga and ivory bandhgala"
              kicker="|| सप्तपदीची चाहूल ||"
              title="हसऱ्या क्षणांची गोड सुरुवात"
              cropClassName="h-full w-full object-cover object-[50%_54%]"
              reveal="iris"
              kenBurns="zoomIn"
              divider="diamond"
            />
          )}

          {/* SLIDE 6: Couple Photo Moment II */}
          {currentSlide.id === 'moment-2' && (
            <CoupleArchMomentSlide
              key="slide-moment-2"
              src={REEL_ASSETS.couplePhoto2}
              alt="Pooja and Akshay embracing softly beside white floral blossoms"
              kicker="|| स्नेह बंधन ||"
              title="प्रेम, विश्वास आणि अतूट साथ"
              cropClassName="h-full w-full origin-top scale-[1.18] object-cover object-[50%_10%]"
              reveal="centerCurtain"
              kenBurns="panRight"
              divider="heart"
            />
          )}

          {/* SLIDE 7: Couple Photo Moment III */}
          {currentSlide.id === 'moment-3' && (
            <CoupleArchMomentSlide
              key="slide-moment-3"
              src={REEL_ASSETS.couplePhoto3}
              alt="Couple standing together in peach embroidered lehenga and floral Nehru jacket"
              kicker="|| नव्या प्रवासाकडे ||"
              title="दोन मने, एक सुंदर स्वप्न"
              cropClassName="h-full w-full origin-top-left scale-[1.14] object-cover object-[35%_12%]"
              reveal="silkWipe"
              kenBurns="zoomOut"
              divider="diamond"
            />
          )}

          {/* SLIDE 8: Couple Photo Moment IV */}
          {currentSlide.id === 'moment-4' && (
            <CoupleArchMomentSlide
              key="slide-moment-4"
              src={REEL_ASSETS.couplePhoto4}
              alt="Couple holding hands lovingly in front of lush green banana leaves"
              kicker="|| शुभ आशीर्वाद ||"
              title="आयुष्यभराची सुंदर साथ"
              cropClassName="h-full w-full object-cover object-[50%_20%]"
              reveal="risingBloom"
              kenBurns="floatUp"
              divider="heart"
            />
          )}

          {/* SLIDE 9: शुभ मुहूर्त — रविवार दि. २७ डिसेंबर २०२६, दुपारी १:१५ वाजता */}
          {currentSlide.id === 'muhurat' && (
            <motion.div
              key="slide-muhurat"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex h-full w-full flex-col items-center justify-between"
            >
              <AnimatedPortrait delay={0.08} sway={false} className="flex h-[18%] w-[38%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.iconVelvetRingBox}
                  alt="Open crimson velvet box with sparkling engagement diamond ring"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>

              <InkWipeText delay={0.18}>
                <p className="font-marathi-display text-[8.2cqw] leading-none text-[#8A1123]">
                  साखरपुडा
                </p>
                <p className="mt-[0.5cqw] font-marathi-body text-[3.8cqw] font-semibold text-[#8A1123]">
                  समारंभ
                </p>
              </InkWipeText>

              <GoldHeartDivider />

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28 }}
                className="space-y-[0.8cqw] font-marathi-body text-[#8A1123]"
              >
                <p className="text-[3.5cqw] font-semibold">
                  {ENGAGEMENT_DATA.date.marathiLine}
                </p>
                <p className="text-[4.6cqw] font-bold">
                  {ENGAGEMENT_DATA.date.timeLine}
                </p>
                <p className="text-[2.9cqw] font-medium text-[#6B1E28]">
                  {ENGAGEMENT_DATA.date.closingLine}
                </p>
              </motion.div>

              <AnimatedPortrait delay={0.34} className="flex h-[32%] w-[90%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.slide5CoupleGreen}
                  mask="centerSofa"
                  alt="Smiling bride in green saree and groom in blush pink vest seated together"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>
            </motion.div>
          )}

          {/* SLIDE 6: शुभ कार्यस्थळ — यशवंत हॉल, गड मुडशिंगी, कोल्हापूर */}
          {currentSlide.id === 'venue' && (
            <motion.div
              key="slide-venue"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex h-full w-full flex-col items-center justify-between"
            >
              <AnimatedPortrait delay={0.08} sway={false} className="flex h-[18%] w-[52%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.iconRingsLaurel}
                  alt="Gold engagement rings above olive laurel sprigs"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>

              <InkWipeText delay={0.18}>
                <h2 className="font-marathi-display text-[8cqw] text-[#8A1123]">
                  {ENGAGEMENT_DATA.venue.headingMarathi}
                </h2>
              </InkWipeText>

              <GoldDiamondDivider />

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28 }}
                className="space-y-[0.5cqw] font-marathi-body text-[#8A1123]"
              >
                <p className="text-[4.6cqw] font-bold">
                  {ENGAGEMENT_DATA.venue.hallMarathi}
                </p>
                <p className="text-[3.5cqw] font-semibold">
                  {ENGAGEMENT_DATA.venue.areaMarathi}
                </p>
                <p className="text-[3cqw] font-medium text-[#6B1E28]">
                  {ENGAGEMENT_DATA.venue.stateMarathi}
                </p>
                <div className="pt-[0.8cqw]">
                  <a
                    href={ENGAGEMENT_DATA.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="pointer-events-auto relative z-30 inline-flex min-h-[34px] items-center gap-[1.2cqw] px-[2cqw] py-[0.8cqw] text-[3cqw] font-semibold text-[#8A1123] underline underline-offset-4 hover:text-[#5B1219] cursor-pointer"
                  >
                    <MapPin className="h-[3.2cqw] w-[3.2cqw]" />
                    <span>Open Location Map</span>
                  </a>
                </div>
              </motion.div>

              <GoldDiamondDivider />

              <AnimatedPortrait delay={0.34} className="flex h-[32%] w-[80%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.slide6CoupleRings}
                  mask="softBottom"
                  alt="Smiling couple in pink lehenga and navy bandhgala showing their engagement rings"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>
            </motion.div>
          )}

          {/* SLIDE 7: निमंत्रक — समस्त जाधव आणि पाटील परिवार */}
          {currentSlide.id === 'hosts' && (
            <motion.div
              key="slide-hosts"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex h-full w-full flex-col items-center justify-between"
            >
              <AnimatedPortrait delay={0.08} sway={false} className="flex h-[18%] aspect-square items-center justify-center">
                <MonogramWreath brideInitial="P" groomInitial="A" className="h-full w-full" />
              </AnimatedPortrait>

              <InkWipeText delay={0.18}>
                <h2 className="font-marathi-display text-[8.4cqw] text-[#8A1123]">
                  {ENGAGEMENT_DATA.hosts.headingMarathi}
                </h2>
              </InkWipeText>

              <GoldHeartDivider />

              <InkWipeText delay={0.28} className="space-y-[0.8cqw] font-marathi-body text-[#8A1123]">
                <p className="text-[4.1cqw] font-bold">
                  {ENGAGEMENT_DATA.hosts.familyMarathi}
                </p>
                <p className="text-[3cqw] font-medium text-[#6B1E28]">
                  {ENGAGEMENT_DATA.hosts.closingMarathi}
                </p>
              </InkWipeText>

              <AnimatedPortrait delay={0.34} className="flex h-[34%] w-[88%] items-center justify-center">
                <BlendedIllustration
                  src={REEL_ASSETS.slide7CoupleSwing}
                  mask="swingTopFade"
                  alt="Couple seated together on a floral swing"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </AnimatedPortrait>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Royal Velvet Closing Curtains & Thank You Finale */}
      <AnimatePresence>
        {isFinished && (
          <motion.div
            key="curtain-finale"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 1.05 }}
            className="pointer-events-auto absolute inset-0 z-30 overflow-hidden"
            role="region"
            aria-label="Invitation complete — Thank You"
          >
            {/* Left Pleated Velvet Curtain */}
            <motion.div
              initial={prefersReducedMotion ? { x: '0%' } : { x: '-102%' }}
              animate={{ x: '0%' }}
              exit={{ x: '-102%' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 1.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/2 border-r-[3px] border-[#DFB966] shadow-[6px_0_24px_rgba(20,2,5,0.65)]"
              style={{
                backgroundColor: '#5B0B17',
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(24,2,6,0.52) 0%, rgba(138,17,35,0.22) 7%, rgba(180,38,58,0.16) 11%, rgba(38,4,9,0.58) 17%), linear-gradient(180deg, rgba(22,2,6,0.45) 0%, rgba(122,16,32,0.15) 45%, rgba(28,3,7,0.62) 100%)',
              }}
            >
              {/* Inner gold brocade stripe */}
              <div className="absolute inset-y-0 right-[6px] w-[1.5px] bg-[#E5C272]/45" />
            </motion.div>

            {/* Right Pleated Velvet Curtain */}
            <motion.div
              initial={prefersReducedMotion ? { x: '0%' } : { x: '102%' }}
              animate={{ x: '0%' }}
              exit={{ x: '102%' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 1.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-1/2 border-l-[3px] border-[#DFB966] shadow-[-6px_0_24px_rgba(20,2,5,0.65)]"
              style={{
                backgroundColor: '#5B0B17',
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(38,4,9,0.58) 0%, rgba(180,38,58,0.16) 6%, rgba(138,17,35,0.22) 10%, rgba(24,2,6,0.52) 17%), linear-gradient(180deg, rgba(22,2,6,0.45) 0%, rgba(122,16,32,0.15) 45%, rgba(28,3,7,0.62) 100%)',
              }}
            >
              {/* Inner gold brocade stripe */}
              <div className="absolute inset-y-0 left-[6px] w-[1.5px] bg-[#E5C272]/45" />
            </motion.div>

            {/* Top Royal Gold-Trimmed Curtain Pelmet */}
            <motion.div
              initial={prefersReducedMotion ? { y: '0%' } : { y: '-100%' }}
              animate={{ y: '0%' }}
              exit={{ y: '-100%' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.7,
                delay: prefersReducedMotion ? 0 : 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[10%] border-b-2 border-[#E3BE6A]/85 bg-gradient-to-b from-[#33040C] via-[#4D0713] to-[#650C1B] shadow-[0_10px_28px_rgba(12,1,4,0.6)]"
            />

            {/* Clickable Middle Curtain Zone to Reopen & Replay */}
            <button
              type="button"
              onClick={onReplay}
              aria-label="Reopen curtains and replay invitation"
              className="absolute inset-y-[10%] left-[12%] right-[12%] z-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DA95]/70 rounded-xl"
            />

            {/* Centered Thank You Message */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: prefersReducedMotion ? 0 : 0.25 } }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.7,
                delay: prefersReducedMotion ? 0 : 0.85,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pointer-events-none relative z-40 flex h-full w-full flex-col items-center justify-center px-[12%] text-center"
              style={{
                background:
                  'radial-gradient(ellipse 72% 48% at 50% 50%, rgba(36,3,8,0.68) 0%, rgba(36,3,8,0.22) 55%, rgba(36,3,8,0) 80%)',
              }}
            >
              <GoldHeartDivider className="mb-[4cqw] opacity-90 [&>svg]:text-[#E8C97B]" />

              <h2 className="font-marathi-display text-[13cqw] leading-[1.1] text-[#F7DF9E] drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)]">
                धन्यवाद
              </h2>

              <p className="mt-[1cqw] font-crest text-[7.8cqw] italic tracking-wide text-[#FFF7E6] drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                Thank You
              </p>

              <p className="mt-[3.5cqw] max-w-[90%] font-marathi-body text-[3.8cqw] leading-[1.6] font-medium text-[#F5E3C8]">
                आपण उपस्थित राहावे
              </p>

              <p className="mt-[3.5cqw] font-marathi-body text-[3.2cqw] font-semibold tracking-wide text-[#E7C77A]">
                {ENGAGEMENT_DATA.bride.firstMarathi} &amp; {ENGAGEMENT_DATA.groom.firstMarathi} · २७ डिसेंबर २०२६
              </p>

              <GoldDiamondDivider className="mt-[4.5cqw] opacity-85 [&>svg]:text-[#E8C97B]" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
