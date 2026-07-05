"use client";

import { motion } from "framer-motion";

/**
 * The animated hero illustration: a large duotone player mid-smash over a
 * stylized court, with an animated ball trail arcing across the scene and
 * floating paddle/ball accents. Layers animate in with parallax-style offsets.
 */
export function HeroScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 480" className={className} role="img" aria-label="Illustration of a table tennis player mid-smash">
      {/* backdrop geometry */}
      <motion.g
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <circle cx="330" cy="210" r="185" fill="var(--brand)" opacity="0.14" />
        <circle cx="330" cy="210" r="130" fill="none" stroke="var(--brand)" strokeWidth="1.5" opacity="0.3" strokeDasharray="4 10" />
        <path d="M60 40 100 40 60 80Z" fill="var(--wood-light)" opacity="0.5" />
        <circle cx="500" cy="70" r="5" fill="var(--wood-light)" opacity="0.7" />
        <circle cx="80" cy="330" r="4" fill="var(--brand)" opacity="0.7" />
      </motion.g>

      {/* table */}
      <motion.g
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
      >
        <rect x="40" y="368" width="480" height="16" rx="4" fill="var(--brand-deep)" />
        <rect x="40" y="368" width="480" height="5" rx="2.5" fill="#ff5a60" opacity="0.55" />
        <path d="M90 384 76 452M470 384l14 68M170 384l-6 34M390 384l6 34" stroke="var(--smoke)" strokeWidth="9" strokeLinecap="round" />
        <path d="M280 330v38" stroke="var(--cream)" strokeWidth="4" />
        <path d="M252 330h56" stroke="var(--cream)" strokeWidth="4" strokeLinecap="round" />
        <path d="M258 338h44M258 348h44M258 358h44" stroke="var(--cream)" strokeWidth="1.4" opacity="0.5" />
      </motion.g>

      {/* player mid-smash */}
      <motion.g
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: "easeOut" }}
      >
        {/* back arm */}
        <path d="M164 208 120 250" stroke="var(--cream)" strokeWidth="15" strokeLinecap="round" opacity="0.55" />
        {/* legs — lunging */}
        <path d="M160 268 118 368M160 268l64 78" stroke="var(--cream)" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M118 368l-14 4M224 346l16 10" stroke="var(--brand)" strokeWidth="12" strokeLinecap="round" />
        {/* torso leaning into the shot */}
        <path d="M166 196 158 272" stroke="var(--cream)" strokeWidth="26" strokeLinecap="round" />
        {/* head */}
        <circle cx="178" cy="168" r="22" fill="var(--cream)" />
        <path d="M158 162a22 22 0 0 1 40-4" stroke="var(--brand)" strokeWidth="6" fill="none" strokeLinecap="round" />
        {/* striking arm raised high */}
        <path d="M170 210 236 138" stroke="var(--cream)" strokeWidth="15" strokeLinecap="round" />
        {/* paddle */}
        <motion.g
          initial={{ rotate: -14 }}
          animate={{ rotate: 6 }}
          transition={{ duration: 2.6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
          style={{ originX: "244px", originY: "132px" }}
        >
          <ellipse cx="252" cy="118" rx="19" ry="23" fill="var(--brand)" />
          <ellipse cx="252" cy="118" rx="19" ry="23" fill="none" stroke="var(--cream)" strokeWidth="2" opacity="0.35" />
          <rect x="247" y="138" width="10" height="17" rx="4.5" fill="var(--wood-light)" />
        </motion.g>
      </motion.g>

      {/* animated ball + trail */}
      <motion.path
        d="M268 104 C 340 40, 440 60, 512 148"
        fill="none"
        stroke="var(--cream)"
        strokeWidth="2.5"
        strokeDasharray="2 10"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 1.4, delay: 0.9, ease: "easeOut" }}
      />
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
      >
        <motion.g
          animate={{ x: [0, 244, 0], y: [0, 44, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", times: [0, 0.5, 1] }}
        >
          <circle cx="268" cy="104" r="9" fill="var(--cream)" />
          <circle cx="268" cy="104" r="9" fill="none" stroke="var(--brand)" strokeWidth="1.5" opacity="0.5" />
        </motion.g>
      </motion.g>

      {/* floating accents */}
      <motion.g
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <g transform="rotate(24 470 300)">
          <ellipse cx="470" cy="296" rx="13" ry="16" fill="var(--wood-light)" />
          <rect x="466.5" y="310" width="7" height="12" rx="3" fill="var(--wood-dark)" />
        </g>
      </motion.g>
      <motion.circle
        cx="92"
        cy="120"
        r="7"
        fill="var(--cream)"
        opacity="0.85"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      />
    </svg>
  );
}
