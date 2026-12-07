/**
 * Delicate gold ornamental dividers and circular wreath monogram scaling proportionally via container queries.
 */

export function GoldDiamondDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex w-full items-center justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 260 18" className="h-auto w-[78%] text-[#B88B38]" fill="none">
        <path
          d="M6 9H116M144 9H254"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path d="M6 9L13 5.5L10 9L13 12.5L6 9Z" fill="currentColor" />
        <path d="M254 9L247 5.5L250 9L247 12.5L254 9Z" fill="currentColor" />
        <path
          d="M130 3L136 9L130 15L124 9L130 3Z"
          stroke="currentColor"
          strokeWidth="1.3"
          fill="currentColor"
          fillOpacity="0.25"
        />
        <circle cx="119" cy="9" r="1.5" fill="currentColor" />
        <circle cx="141" cy="9" r="1.5" fill="currentColor" />
      </svg>
    </div>
  );
}

export function GoldHeartDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex w-full items-center justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 240 20" className="h-auto w-[74%] text-[#C29542]" fill="none">
        <path
          d="M8 10H104M136 10H232"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="8" cy="10" r="2" fill="currentColor" />
        <circle cx="232" cy="10" r="2" fill="currentColor" />
        <path
          d="M120 16.5C120 16.5 112 11.6 112 7.2C112 5.1 113.7 3.5 115.7 3.5C117.3 3.5 118.8 4.4 120 5.9C121.2 4.4 122.7 3.5 124.3 3.5C126.3 3.5 128 5.1 128 7.2C128 11.6 120 16.5 120 16.5Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

export function MonogramWreath({
  brideInitial = 'P',
  groomInitial = 'A',
  className = '',
}: {
  brideInitial?: string;
  groomInitial?: string;
  className?: string;
}) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 130 130" className="h-full w-full text-[#9E7834]" fill="none" aria-hidden="true">
        <circle cx="65" cy="65" r="52" stroke="currentColor" strokeWidth="1" opacity="0.6" />
        <path d="M22 86Q36 112 68 117" stroke="currentColor" strokeWidth="1.2" />
        {[26, 35, 45, 56].map((x, idx) => (
          <ellipse
            key={x}
            cx={x}
            cy={90 + idx * 7}
            rx="6"
            ry="2.5"
            transform={`rotate(${-35 + idx * 12} ${x} ${90 + idx * 7})`}
            fill="currentColor"
            fillOpacity="0.45"
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center font-crest text-[#8B6828]">
        <span className="-translate-y-[10%] text-[6.8cqw] font-medium">{brideInitial}</span>
        <span className="mx-[2%] text-[8.5cqw] italic font-normal">&amp;</span>
        <span className="translate-y-[12%] text-[6.8cqw] font-medium">{groomInitial}</span>
      </div>
    </div>
  );
}
