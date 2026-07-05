import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Tone = "red" | "wood" | "neutral" | "green" | "amber" | "outline";

const tones: Record<Tone, string> = {
  red: "bg-brand/15 text-[#ff7a80] border-brand/30",
  wood: "bg-wood/15 text-wood-light border-wood/30",
  neutral: "bg-white/8 text-cream/80 border-white/10",
  green: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  amber: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  outline: "bg-transparent text-cream/70 border-cream/25",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
