import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, LabelHTMLAttributes, TextareaHTMLAttributes } from "react";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-xl border border-white/12 bg-smoke px-4 py-3 text-sm text-cream placeholder:text-cream/35",
        "transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-xl border border-white/12 bg-smoke px-4 py-3 text-sm text-cream placeholder:text-cream/35",
        "transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30",
        className
      )}
      {...props}
    />
  );
}

export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("mb-1.5 block text-xs font-bold uppercase tracking-wider text-cream/60", className)}
      {...props}
    />
  );
}
