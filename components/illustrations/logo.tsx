import { cn } from "@/lib/utils";

/** SmashPoint logo mark: a paddle tilted mid-swing with a ball at smash point. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("block", className)} aria-hidden>
      <g transform="rotate(-24 20 20)">
        <circle cx="18" cy="16" r="11.5" fill="var(--brand)" />
        <circle cx="18" cy="16" r="11.5" fill="none" stroke="var(--cream)" strokeWidth="1.4" opacity="0.35" />
        <rect x="15.6" y="26" width="4.8" height="10" rx="2.2" fill="var(--wood-light)" />
      </g>
      <circle cx="32" cy="8" r="3.6" fill="var(--cream)" />
      <path d="M25 15c2-2.6 4-4.4 6-5.6" stroke="var(--cream)" strokeWidth="1.4" strokeDasharray="1 3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-9 w-9" />
      <span
        className={cn(
          "font-display text-2xl leading-none tracking-wide",
          dark ? "text-ink" : "text-cream"
        )}
      >
        SMASH<span className="text-brand">POINT</span>
      </span>
    </span>
  );
}
