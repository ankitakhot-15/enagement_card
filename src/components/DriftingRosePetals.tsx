import { motion, useReducedMotion } from 'motion/react';

interface SoftPetal {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  blur: number;
}

const SOFT_PETALS: SoftPetal[] = [
  { id: 1, left: '16%', size: 18, duration: 9.5, delay: 0.2, drift: 26, blur: 1.5 },
  { id: 2, left: '34%', size: 14, duration: 11.2, delay: 1.8, drift: -20, blur: 0.8 },
  { id: 3, left: '54%', size: 22, duration: 10.4, delay: 3.1, drift: 18, blur: 2.2 },
  { id: 4, left: '72%', size: 15, duration: 12.1, delay: 0.9, drift: -24, blur: 1.2 },
  { id: 5, left: '84%', size: 19, duration: 9.8, delay: 4.2, drift: 15, blur: 1.8 },
  { id: 6, left: '25%', size: 13, duration: 11.6, delay: 5.5, drift: -16, blur: 0.5 },
];

export function DriftingRosePetals({ active = true }: { active?: boolean }) {
  const prefersReducedMotion = useReducedMotion();

  if (!active || prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {SOFT_PETALS.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '-8%', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['-8%', '108%'],
            x: [0, p.drift, -p.drift * 0.4, p.drift * 0.6],
            opacity: [0, 0.55, 0.45, 0],
            rotate: [0, 145, 290],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: p.left,
            filter: `blur(${p.blur}px)`,
          }}
          className="absolute top-0 text-[#C85A78]/65"
        >
          <svg width={p.size} height={p.size * 1.25} viewBox="0 0 20 25" fill="currentColor">
            <path d="M10 1C15.5 6 19 12.5 16.5 19C14.5 23.2 11.5 24 10 24C8.5 24 5.5 23.2 3.5 19C1 12.5 4.5 6 10 1Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
