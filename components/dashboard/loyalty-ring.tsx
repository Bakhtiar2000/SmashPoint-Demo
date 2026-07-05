"use client";

import { motion } from "framer-motion";

/** Animated loyalty-points progress ring. */
export function LoyaltyRing({ points, nextTier, tierName }: { points: number; nextTier: number; tierName: string }) {
  const pct = Math.min(points / nextTier, 1);
  const r = 52;
  const c = 2 * Math.PI * r;

  return (
    <div className="relative mx-auto h-36 w-36">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="var(--wood-light)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - pct) }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl text-wood-light">{points.toLocaleString()}</span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cream/45">
          {nextTier - points} to {tierName}
        </span>
      </div>
    </div>
  );
}
