import type { SVGProps } from "react";

/**
 * Custom SVG icon set in the SmashPoint brand style: flat vector shapes,
 * consistent 2px strokes, red/black/white/wood palette, rounded joins.
 * Every icon inherits `currentColor` unless a brand accent is intentional.
 */

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base(size: number | undefined, props: Omit<IconProps, "size">) {
  return {
    width: size ?? 24,
    height: size ?? 24,
    viewBox: "0 0 48 48",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
    ...props,
  };
}

export function PaddleIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <circle cx="21" cy="19" r="13" fill="var(--brand)" />
      <circle cx="21" cy="19" r="13" stroke="currentColor" strokeWidth="2" />
      <path
        d="M28.5 29.5 36 40c1.4 2 .8 4-1 5s-3.6.4-4.6-1.6l-6-11.9"
        fill="var(--wood-light)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="36" cy="10" r="4.5" fill="var(--cream)" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function BallIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <circle cx="24" cy="24" r="14" fill="var(--cream)" stroke="currentColor" strokeWidth="2" />
      <path d="M14 15c6 4 8 11 6 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function NetIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <path d="M8 18h32v12H8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 18v12M24 18v12M32 18v12M8 24h32" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 14v20M40 14v20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="6" y="30" width="4" height="6" rx="1" fill="var(--brand)" />
      <rect x="38" y="30" width="4" height="6" rx="1" fill="var(--brand)" />
    </svg>
  );
}

/** Table seen top-down with centre line and net. */
export function TableTopIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <rect x="9" y="6" width="30" height="36" rx="2" fill="var(--brand-deep)" stroke="currentColor" strokeWidth="2" />
      <path d="M24 8v32" stroke="var(--cream)" strokeWidth="1.6" strokeDasharray="3 3" />
      <path d="M7 24h34" stroke="var(--cream)" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="9" y="6" width="30" height="36" rx="2" stroke="var(--cream)" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

/** Table from the side with legs and net. */
export function TableSideIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <rect x="6" y="20" width="36" height="4" rx="1" fill="var(--brand-deep)" stroke="currentColor" strokeWidth="2" />
      <path d="M12 24 10 40M36 24l2 16M17 24l-1 8M31 24l1 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 12v8" stroke="currentColor" strokeWidth="2" />
      <path d="M20 12h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="33" cy="12" r="3" fill="var(--cream)" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function TrophyIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <path
        d="M16 8h16v10a8 8 0 0 1-16 0V8Z"
        fill="var(--wood-light)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M16 10h-5a5 5 0 0 0 5 8M32 10h5a5 5 0 0 1-5 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 26v6" stroke="currentColor" strokeWidth="2" />
      <path d="M17 38c0-3.3 3.1-6 7-6s7 2.7 7 6v2H17v-2Z" fill="var(--brand)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function MedalIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <path d="m17 6 7 14 7-14" stroke="var(--brand)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="30" r="10" fill="var(--wood-light)" stroke="currentColor" strokeWidth="2" />
      <path d="m24 25 1.7 3.4 3.8.6-2.7 2.7.6 3.8-3.4-1.8-3.4 1.8.6-3.8-2.7-2.7 3.8-.6L24 25Z" fill="var(--ink)" />
    </svg>
  );
}

export function RobotIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <rect x="12" y="16" width="24" height="18" rx="4" fill="var(--smoke)" stroke="currentColor" strokeWidth="2" />
      <circle cx="20" cy="24" r="2.6" fill="var(--brand)" />
      <circle cx="28" cy="24" r="2.6" fill="var(--brand)" />
      <path d="M24 16v-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="8.5" r="2.5" fill="var(--cream)" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 34v6M34 34v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M36 22h5m-5 6h5" stroke="var(--wood-light)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function FloorIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <path d="M6 34 24 12l18 22" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M6 34h36" stroke="var(--wood)" strokeWidth="4" strokeLinecap="round" />
      <path d="M12 40h24" stroke="var(--wood-light)" strokeWidth="4" strokeLinecap="round" />
      <path d="M19 28h10" stroke="var(--brand)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function AcIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <rect x="8" y="10" width="32" height="12" rx="3" fill="var(--smoke)" stroke="currentColor" strokeWidth="2" />
      <path d="M12 18h18" stroke="var(--cream)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M14 28c2 3 0 5-1 7m11-7c2 3 0 5-1 7m11-7c2 3 0 5-1 7" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LightsIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <rect x="14" y="8" width="20" height="8" rx="2" fill="var(--smoke)" stroke="currentColor" strokeWidth="2" />
      <path d="M24 4v4M10 12h4m20 0h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="m18 20-3 10m9-10v10m9-10 3 10" stroke="var(--wood-light)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="38" r="4" fill="var(--brand)" opacity="0.9" />
    </svg>
  );
}

export function BranchPinIcon({ size, ...props }: IconProps) {
  return (
    <svg {...base(size, props)}>
      <path
        d="M24 4c-8 0-14 6-14 14 0 10 14 26 14 26s14-16 14-26c0-8-6-14-14-14Z"
        fill="var(--brand)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="18" r="6" fill="var(--cream)" />
      <path d="M21 15c2 1.6 3 4.4 2.4 7" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
