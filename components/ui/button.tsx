import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "wood";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white cta-glow hover:bg-brand-deep active:scale-[0.98] border border-transparent",
  outline:
    "border border-cream/25 text-cream hover:border-brand hover:text-white hover:bg-brand/10 active:scale-[0.98]",
  ghost: "text-cream/80 hover:text-white hover:bg-white/5 border border-transparent",
  wood: "bg-wood text-ink font-bold hover:bg-wood-light active:scale-[0.98] border border-transparent",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50 disabled:pointer-events-none";

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return <button className={cn(baseClasses, variants[variant], sizes[size], className)} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  href,
  children,
  ...props
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
  href: string;
  children: ReactNode;
  "aria-label"?: string;
}) {
  return (
    <Link href={href} className={cn(baseClasses, variants[variant], sizes[size], className)} {...props}>
      {children}
    </Link>
  );
}
