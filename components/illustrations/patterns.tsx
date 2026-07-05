import { useId } from "react";

/**
 * Decorative SVG background patterns. Rendered as absolutely-positioned
 * layers behind content; parents should be `relative overflow-hidden`.
 */

/** Subtle wood-grain texture in the warm paddle-wood palette. */
export function WoodGrain({ className, opacity = 0.35 }: { className?: string; opacity?: number }) {
  const id = useId();
  return (
    <svg className={className} aria-hidden width="100%" height="100%" style={{ opacity }}>
      <defs>
        <pattern id={id} width="220" height="90" patternUnits="userSpaceOnUse">
          <rect width="220" height="90" fill="var(--wood-dark)" />
          <path
            d="M0 12c40-6 80 8 120 2s70-10 100-4M0 34c50-8 90 10 140 3s60-9 80-5M0 58c35-5 75 9 115 3s75-11 105-4M0 80c45-7 85 8 130 2s70-8 90-4"
            stroke="var(--wood)"
            strokeWidth="2.5"
            fill="none"
            opacity="0.55"
          />
          <path
            d="M0 22c45-5 95 7 135 2s65-8 85-5M0 46c40-7 90 9 130 4s70-10 90-5M0 70c50-6 90 7 130 1s70-9 90-3"
            stroke="var(--wood-light)"
            strokeWidth="1.4"
            fill="none"
            opacity="0.4"
          />
          <ellipse cx="60" cy="28" rx="16" ry="5" stroke="var(--wood-light)" strokeWidth="1.2" fill="none" opacity="0.5" />
          <ellipse cx="60" cy="28" rx="8" ry="2.4" stroke="var(--wood)" strokeWidth="1.2" fill="none" opacity="0.6" />
          <ellipse cx="170" cy="64" rx="13" ry="4" stroke="var(--wood-light)" strokeWidth="1.2" fill="none" opacity="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Faint top-down court-floor line pattern for dark sections. */
export function CourtLines({ className, opacity = 0.08 }: { className?: string; opacity?: number }) {
  const id = useId();
  return (
    <svg className={className} aria-hidden width="100%" height="100%" style={{ opacity }}>
      <defs>
        <pattern id={id} width="160" height="160" patternUnits="userSpaceOnUse">
          <rect x="20" y="20" width="120" height="120" rx="4" fill="none" stroke="var(--cream)" strokeWidth="1.5" />
          <path d="M80 20v120" stroke="var(--cream)" strokeWidth="1" strokeDasharray="6 6" />
          <path d="M20 80h120" stroke="var(--cream)" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Halftone dot fade, used as an energy accent in hero corners. */
export function DotFade({ className, opacity = 0.25 }: { className?: string; opacity?: number }) {
  const id = useId();
  return (
    <svg className={className} aria-hidden width="100%" height="100%" style={{ opacity }}>
      <defs>
        <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2" fill="var(--brand)" />
        </pattern>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="70%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-mask`}>
          <rect width="100%" height="100%" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} mask={`url(#${id}-mask)`} />
    </svg>
  );
}
