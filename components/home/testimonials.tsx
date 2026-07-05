"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/data/misc";
import { GeoAvatar } from "@/components/illustrations/avatar";
import { cn } from "@/lib/utils";

/** Auto-advancing testimonial carousel with manual controls. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir: 1 | -1) => {
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [go, paused]);

  const item = testimonials[index];

  return (
    <div
      className="relative mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Quote className="absolute -top-6 left-0 h-14 w-14 text-brand/25" aria-hidden />
      <div className="min-h-[240px] sm:min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45 }}
            className="text-center"
          >
            <blockquote className="text-lg leading-relaxed text-cream/85 sm:text-xl">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-center gap-3">
              <GeoAvatar spec={item.avatar} className="h-12 w-12" showInitials={false} />
              <div className="text-left">
                <p className="text-sm font-bold text-cream">{item.name}</p>
                <p className="text-xs text-cream/50">{item.role}</p>
              </div>
              <span className="ml-2 flex" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn("h-3.5 w-3.5", i < item.rating ? "fill-wood-light text-wood-light" : "text-white/15")}
                    aria-hidden
                  />
                ))}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="rounded-full border border-white/15 p-2.5 text-cream/70 transition-colors hover:border-brand hover:text-brand"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
        </button>
        <div className="flex gap-2" role="tablist" aria-label="Testimonials">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={i === index}
              aria-label={`Testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === index ? "w-7 bg-brand" : "w-2 bg-white/20 hover:bg-white/40"
              )}
            />
          ))}
        </div>
        <button
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="rounded-full border border-white/15 p-2.5 text-cream/70 transition-colors hover:border-brand hover:text-brand"
        >
          <ChevronRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
