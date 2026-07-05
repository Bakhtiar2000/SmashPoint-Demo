"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { HeroScene } from "@/components/illustrations/hero-scene";
import { DotFade } from "@/components/illustrations/patterns";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="hero-gradient relative overflow-hidden pt-[72px]" aria-label="SmashPoint hero">
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72">
        <DotFade className="h-full w-full" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:min-h-[calc(100vh-72px)] lg:grid-cols-2 lg:gap-6 lg:pb-24 lg:pt-0">
        <div className="relative z-10 max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#ff7a80]"
          >
            <span className="inline-block h-2 w-2 animate-pulse-soft rounded-full bg-brand" aria-hidden />
            Academy + Indoor Zone · Dhaka
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-display text-6xl leading-[0.9] text-cream sm:text-7xl lg:text-8xl"
          >
            EVERY POINT
            <br />
            <span className="text-brand">STARTS HERE.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-6 text-lg leading-relaxed text-cream/65"
          >
            Champion coaches, 30 competition tables across three branches, and a booking system that
            gets you playing in under a minute. Train seriously — or just come smash after work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <ButtonLink href="/booking" size="lg">
              Book a Table
            </ButtonLink>
            <ButtonLink href="/academy" variant="outline" size="lg">
              Join the Academy
            </ButtonLink>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-xs font-semibold uppercase tracking-widest text-cream/35"
          >
            First class free · No card required
          </motion.p>
        </div>

        <div className="relative">
          <HeroScene className="mx-auto w-full max-w-xl lg:max-w-none" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 lg:block"
        aria-hidden
      >
        <ChevronDown className="h-6 w-6 animate-bounce text-cream/40" />
      </motion.div>
    </section>
  );
}
