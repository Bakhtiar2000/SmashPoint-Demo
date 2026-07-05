import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Editorial vector scenes — flat, duotone sports-brand illustrations of
 * players in action poses. Used in gallery strips and feature cards where a
 * photo would normally sit. All scenes share a 300×220 canvas and palette.
 */

export type SceneVariant = "serve" | "forehand" | "backhand" | "rally" | "celebration" | "robot";

export const SCENE_LABELS: Record<SceneVariant, string> = {
  serve: "The toss",
  forehand: "Forehand loop",
  backhand: "Backhand flick",
  rally: "Mid rally",
  celebration: "Championship point",
  robot: "Robot lane drills",
};

function Frame({
  children,
  className,
  label,
  bg = "var(--coal)",
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
  bg?: string;
}) {
  const id = useId();
  return (
    <svg viewBox="0 0 300 220" className={cn("block h-auto w-full", className)} role="img" aria-label={`Illustration: ${label}`}>
      <defs>
        <clipPath id={id}>
          <rect width="300" height="220" rx="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="300" height="220" fill={bg} />
        {children}
      </g>
      <rect x="0.5" y="0.5" width="299" height="219" rx="14" fill="none" stroke="rgba(255,255,255,0.1)" />
    </svg>
  );
}

/** Shared flat floor + table used by most scenes. */
function TableAndFloor({ x = 60, flip = false }: { x?: number; flip?: boolean }) {
  return (
    <g transform={flip ? `translate(${x + 150} 0) scale(-1 1) translate(-${x} 0)` : undefined}>
      <rect x="0" y="178" width="300" height="42" fill="var(--wood-dark)" opacity="0.7" />
      <rect x="0" y="178" width="300" height="4" fill="var(--wood-light)" opacity="0.5" />
      <rect x={x} y="140" width="150" height="8" rx="2" fill="var(--brand-deep)" />
      <rect x={x} y="140" width="150" height="3" rx="1.5" fill="#ff5a60" opacity="0.6" />
      <path d={`M${x + 14} 148 L${x + 8} 178 M${x + 136} 148l6 30`} stroke="var(--smoke)" strokeWidth="5" strokeLinecap="round" />
      <path d={`M${x + 75} 124v16`} stroke="var(--cream)" strokeWidth="2.5" />
      <path d={`M${x + 65} 124h20`} stroke="var(--cream)" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/** Geometric player built from strokes; poses via path data. */
function Player({
  head,
  body,
  frontArm,
  backArm,
  legs,
  paddle,
  color = "var(--cream)",
  accent = "var(--brand)",
}: {
  head: { cx: number; cy: number };
  body: string;
  frontArm: string;
  backArm?: string;
  legs: string;
  paddle: { cx: number; cy: number; angle?: number };
  color?: string;
  accent?: string;
}) {
  return (
    <g>
      {backArm && <path d={backArm} stroke={color} strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.55" />}
      <path d={legs} stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={body} stroke={color} strokeWidth="13" strokeLinecap="round" fill="none" />
      <circle cx={head.cx} cy={head.cy} r="11" fill={color} />
      <path
        d={`M${head.cx - 10} ${head.cy - 3} a11 11 0 0 1 20 0`}
        stroke={accent}
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
      <path d={frontArm} stroke={color} strokeWidth="8" strokeLinecap="round" fill="none" />
      <g transform={`rotate(${paddle.angle ?? 0} ${paddle.cx} ${paddle.cy})`}>
        <ellipse cx={paddle.cx} cy={paddle.cy} rx="10" ry="12" fill={accent} />
        <rect x={paddle.cx - 2.5} y={paddle.cy + 9} width="5" height="9" rx="2" fill="var(--wood-light)" />
      </g>
    </g>
  );
}

function BallTrailArc({ d, ball }: { d: string; ball: { cx: number; cy: number } }) {
  return (
    <g>
      <path d={d} stroke="var(--cream)" strokeWidth="2" strokeDasharray="1 8" strokeLinecap="round" fill="none" opacity="0.75" />
      <circle cx={ball.cx} cy={ball.cy} r="5" fill="var(--cream)" />
      <circle cx={ball.cx} cy={ball.cy} r="5" fill="none" stroke="var(--brand)" strokeWidth="1" opacity="0.6" />
    </g>
  );
}

export function PlayerScene({ variant, className }: { variant: SceneVariant; className?: string }) {
  switch (variant) {
    case "serve":
      return (
        <Frame className={className} label={SCENE_LABELS.serve}>
          <circle cx="240" cy="40" r="70" fill="var(--brand)" opacity="0.12" />
          <TableAndFloor x={130} />
          <Player
            head={{ cx: 70, cy: 78 }}
            body="M70 92v38"
            frontArm="M70 100 96 74"
            backArm="M70 104 48 122"
            legs="M70 130l-14 42m14-42 16 42"
            paddle={{ cx: 44, cy: 128, angle: -30 }}
          />
          <BallTrailArc d="M96 70 C 100 40, 104 30, 104 18" ball={{ cx: 104, cy: 16 }} />
        </Frame>
      );
    case "forehand":
      return (
        <Frame className={className} label={SCENE_LABELS.forehand} bg="var(--smoke)">
          <path d="M0 0h130L60 220H0Z" fill="var(--brand)" opacity="0.1" />
          <TableAndFloor x={150} />
          <Player
            head={{ cx: 82, cy: 62 }}
            body="M80 76 74 116"
            frontArm="M78 86 116 68"
            backArm="M78 92 52 106"
            legs="M74 116l-20 50m20-50 26 48"
            paddle={{ cx: 126, cy: 62, angle: 40 }}
          />
          <BallTrailArc d="M136 58 C 180 40, 230 60, 268 96" ball={{ cx: 268, cy: 96 }} />
        </Frame>
      );
    case "backhand":
      return (
        <Frame className={className} label={SCENE_LABELS.backhand}>
          <circle cx="40" cy="180" r="80" fill="var(--wood)" opacity="0.14" />
          <TableAndFloor x={20} flip />
          <Player
            head={{ cx: 224, cy: 66 }}
            body="M224 80v36"
            frontArm="M224 90 188 96"
            backArm="M224 96 250 112"
            legs="M224 116l-16 50m16-50 20 50"
            paddle={{ cx: 178, cy: 96, angle: -70 }}
          />
          <BallTrailArc d="M168 92 C 130 78, 90 90, 52 122" ball={{ cx: 52, cy: 122 }} />
        </Frame>
      );
    case "rally":
      return (
        <Frame className={className} label={SCENE_LABELS.rally} bg="#101012">
          <path d="M150 0v220" stroke="var(--brand)" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.4" />
          <TableAndFloor x={75} />
          <Player
            head={{ cx: 36, cy: 84 }}
            body="M36 98v34"
            frontArm="M36 106 64 96"
            legs="M36 132l-12 44m12-44 16 44"
            paddle={{ cx: 72, cy: 92, angle: 30 }}
          />
          <Player
            head={{ cx: 262, cy: 78 }}
            body="M262 92v36"
            frontArm="M262 100 234 92"
            legs="M262 128l-14 46m14-46 16 46"
            paddle={{ cx: 226, cy: 88, angle: -30 }}
            color="#8a8a8e"
            accent="var(--wood-light)"
          />
          <BallTrailArc d="M80 88 C 130 54, 180 60, 222 86" ball={{ cx: 150, cy: 62 }} />
        </Frame>
      );
    case "celebration":
      return (
        <Frame className={className} label={SCENE_LABELS.celebration} bg="var(--brand-deep)">
          <circle cx="150" cy="240" r="150" fill="#8f0c20" opacity="0.7" />
          {/* confetti */}
          <g fill="var(--cream)">
            <rect x="50" y="34" width="6" height="6" rx="1" transform="rotate(24 53 37)" />
            <rect x="240" y="26" width="6" height="6" rx="1" transform="rotate(-18 243 29)" />
            <rect x="200" y="60" width="5" height="5" rx="1" transform="rotate(40 202 62)" />
            <rect x="92" y="18" width="5" height="5" rx="1" transform="rotate(-30 94 20)" />
            <circle cx="270" cy="80" r="3" />
            <circle cx="28" cy="70" r="3" />
          </g>
          <g fill="var(--wood-light)">
            <rect x="150" y="14" width="6" height="6" rx="1" transform="rotate(12 153 17)" />
            <circle cx="222" cy="44" r="3" />
            <circle cx="70" cy="52" r="3" />
          </g>
          <Player
            head={{ cx: 150, cy: 66 }}
            body="M150 80v42"
            frontArm="M150 88 184 52"
            backArm="M150 88 116 52"
            legs="M150 122l-20 54m20-54 20 54"
            paddle={{ cx: 192, cy: 44, angle: 20 }}
            color="var(--cream)"
            accent="var(--ink)"
          />
          {/* trophy */}
          <g transform="translate(104 28) scale(0.5)">
            <path d="M16 8h16v10a8 8 0 0 1-16 0V8Z" fill="var(--wood-light)" stroke="var(--ink)" strokeWidth="2" />
            <path d="M24 26v6M17 38c0-3.3 3.1-6 7-6s7 2.7 7 6v2H17v-2Z" stroke="var(--ink)" strokeWidth="2" fill="var(--wood-light)" />
          </g>
          <rect x="0" y="196" width="300" height="24" fill="var(--ink)" opacity="0.35" />
        </Frame>
      );
    case "robot":
      return (
        <Frame className={className} label={SCENE_LABELS.robot} bg="var(--coal)">
          <circle cx="60" cy="50" r="60" fill="var(--brand)" opacity="0.08" />
          <TableAndFloor x={40} />
          {/* robot machine at right end of table */}
          <g>
            <rect x="212" y="96" width="42" height="46" rx="8" fill="var(--smoke)" stroke="#3a3a3e" strokeWidth="2" />
            <circle cx="226" cy="114" r="5" fill="var(--brand)" />
            <circle cx="242" cy="114" r="5" fill="var(--brand)" />
            <rect x="222" y="128" width="24" height="5" rx="2.5" fill="var(--wood-light)" />
            <path d="M233 96v-12" stroke="#3a3a3e" strokeWidth="3" strokeLinecap="round" />
            <circle cx="233" cy="79" r="6" fill="var(--cream)" stroke="#3a3a3e" strokeWidth="2" />
          </g>
          <Player
            head={{ cx: 66, cy: 70 }}
            body="M66 84 62 120"
            frontArm="M64 94 96 82"
            legs="M62 120l-16 50m16-50 22 48"
            paddle={{ cx: 104, cy: 76, angle: 35 }}
          />
          {/* stream of balls from robot */}
          <g fill="var(--cream)">
            <circle cx="206" cy="86" r="4.5" />
            <circle cx="176" cy="74" r="4.5" opacity="0.85" />
            <circle cx="146" cy="68" r="4.5" opacity="0.7" />
            <circle cx="120" cy="70" r="4.5" opacity="0.55" />
          </g>
        </Frame>
      );
  }
}
