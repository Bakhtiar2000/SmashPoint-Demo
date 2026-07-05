import { useId } from "react";
import type { AvatarSpec } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Generated geometric portrait used everywhere a person photo would appear.
 * Deterministic from the AvatarSpec so the same person always renders the
 * same artwork: an abstract head/shoulders silhouette over a toned field,
 * with a paddle accent and the player's initials.
 */

const TONES: Record<AvatarSpec["tone"], { bg: string; fg: string; accent: string; text: string }> = {
  red: { bg: "var(--brand-deep)", fg: "#8f0c20", accent: "var(--cream)", text: "var(--cream)" },
  wood: { bg: "var(--wood)", fg: "var(--wood-dark)", accent: "var(--cream)", text: "var(--cream)" },
  dark: { bg: "var(--smoke)", fg: "#000000", accent: "var(--brand)", text: "var(--cream)" },
  cream: { bg: "var(--cream)", fg: "#e2ddd2", accent: "var(--brand)", text: "var(--ink)" },
};

/** Abstract arm/paddle geometry per pose so avatars vary across a grid. */
const POSES: Record<AvatarSpec["pose"], { arm: string; paddle: { cx: number; cy: number; r: number }; ball: { cx: number; cy: number } }> = {
  1: { arm: "M50 62 72 40", paddle: { cx: 76, cy: 35, r: 9 }, ball: { cx: 88, cy: 22 } },
  2: { arm: "M50 64 24 44", paddle: { cx: 20, cy: 39, r: 9 }, ball: { cx: 10, cy: 26 } },
  3: { arm: "M50 66 76 60", paddle: { cx: 82, cy: 58, r: 9 }, ball: { cx: 90, cy: 44 } },
  4: { arm: "M50 62 30 34", paddle: { cx: 26, cy: 28, r: 9 }, ball: { cx: 38, cy: 14 } },
};

export function GeoAvatar({
  spec,
  className,
  showInitials = true,
}: {
  spec: AvatarSpec;
  className?: string;
  showInitials?: boolean;
}) {
  const id = useId();
  const tone = TONES[spec.tone];
  const pose = POSES[spec.pose];
  return (
    <svg viewBox="0 0 100 100" className={cn("block", className)} role="img" aria-label={`Illustrated avatar for ${spec.initials}`}>
      <defs>
        <clipPath id={id}>
          <rect width="100" height="100" rx="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="100" height="100" fill={tone.bg} />
        {/* corner geometry */}
        <circle cx="92" cy="94" r="34" fill={tone.fg} opacity="0.5" />
        <path d="M0 0 34 0 0 34Z" fill={tone.fg} opacity="0.6" />
        {/* head + shoulders silhouette */}
        <circle cx="50" cy="40" r="16" fill={tone.fg} />
        <path d="M22 100c2-24 13-34 28-34s26 10 28 34Z" fill={tone.fg} />
        {/* headband */}
        <path d="M35.5 35a16 16 0 0 1 29 0" fill="none" stroke={tone.accent} strokeWidth="4" strokeLinecap="round" />
        {/* arm + paddle + ball */}
        <path d={pose.arm} stroke={tone.fg} strokeWidth="7" strokeLinecap="round" />
        <circle cx={pose.paddle.cx} cy={pose.paddle.cy} r={pose.paddle.r} fill={tone.accent} />
        <circle cx={pose.ball.cx} cy={pose.ball.cy} r="3.4" fill={tone.text} stroke={tone.fg} strokeWidth="1" />
        {showInitials && (
          <text
            x="9"
            y="93"
            fontFamily="var(--font-bebas), sans-serif"
            fontSize="17"
            letterSpacing="1"
            fill={tone.text}
            opacity="0.92"
          >
            {spec.initials}
          </text>
        )}
      </g>
      <rect width="99" height="99" x="0.5" y="0.5" rx="18" fill="none" stroke="rgba(255,255,255,0.14)" />
    </svg>
  );
}
