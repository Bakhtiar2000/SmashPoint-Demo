import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  dark = false,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-12 max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-brand">
          <span className="inline-block h-2 w-2 rounded-full bg-brand" aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-4xl leading-[0.95] sm:text-5xl md:text-6xl",
          dark ? "text-ink" : "text-cream"
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-ink/65" : "text-cream/60")}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}
