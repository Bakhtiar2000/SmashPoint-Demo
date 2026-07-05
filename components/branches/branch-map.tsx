"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock3, MapPin, Phone, Table2 } from "lucide-react";
import { branches } from "@/data/branches";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * Stylized illustrated city map (not a real maps API) with animated branch
 * pins. Selecting a pin highlights the matching branch card.
 */
export function BranchMap() {
  const [activeId, setActiveId] = useState(branches[0].id);
  const active = branches.find((b) => b.id === activeId) ?? branches[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      {/* illustrated map */}
      <div className="glass-dark relative overflow-hidden rounded-3xl p-2">
        <svg viewBox="0 0 600 420" className="h-auto w-full" role="img" aria-label="Stylized map of Dhaka with SmashPoint branch locations">
          <rect width="600" height="420" rx="18" fill="var(--coal)" />
          {/* river */}
          <path
            d="M-20 330 C 90 300, 150 360, 260 345 S 460 390, 620 350 L 620 440 L -20 440 Z"
            fill="#1a2530"
            opacity="0.9"
          />
          <path
            d="M-20 340 C 90 310, 150 370, 260 355 S 460 400, 620 360"
            stroke="#2e4356"
            strokeWidth="3"
            fill="none"
            opacity="0.8"
          />
          {/* road grid */}
          <g stroke="#26262a" strokeWidth="7" strokeLinecap="round">
            <path d="M80 40 120 300" />
            <path d="M200 20 230 330" />
            <path d="M330 10 310 340" />
            <path d="M440 30 470 320" />
            <path d="M30 110 560 90" />
            <path d="M40 200 570 180" />
            <path d="M50 280 580 260" />
          </g>
          <g stroke="#303036" strokeWidth="2.5" strokeDasharray="10 12" strokeLinecap="round">
            <path d="M80 40 120 300M200 20 230 330M330 10 310 340M440 30 470 320" />
            <path d="M30 110 560 90M40 200 570 180M50 280 580 260" />
          </g>
          {/* park blocks */}
          <g fill="#17251a">
            <rect x="255" y="105" width="60" height="46" rx="10" />
            <rect x="470" y="200" width="70" height="52" rx="10" />
            <rect x="90" y="220" width="52" height="40" rx="10" />
          </g>
          {/* city blocks */}
          <g fill="#1d1d21">
            <rect x="140" y="60" width="44" height="30" rx="5" />
            <rect x="360" y="50" width="56" height="28" rx="5" />
            <rect x="250" y="210" width="48" height="34" rx="5" />
            <rect x="380" y="230" width="42" height="30" rx="5" />
            <rect x="150" y="130" width="38" height="28" rx="5" />
            <rect x="480" y="120" width="46" height="32" rx="5" />
          </g>

          {/* branch pins */}
          {branches.map((b) => {
            const x = (b.mapPosition.x / 100) * 600;
            const y = (b.mapPosition.y / 100) * 420;
            const isActive = b.id === activeId;
            return (
              <g key={b.id} transform={`translate(${x} ${y})`} className="cursor-pointer" onClick={() => setActiveId(b.id)}>
                {isActive && (
                  <motion.circle
                    r="26"
                    fill="var(--brand)"
                    opacity="0.25"
                    animate={{ r: [20, 30, 20], opacity: [0.3, 0.1, 0.3] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                <motion.g whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.95 }}>
                  <path
                    d="M0 6 C -12 -8, -9 -26, 0 -26 C 9 -26, 12 -8, 0 6 Z"
                    fill={isActive ? "var(--brand)" : "var(--smoke)"}
                    stroke={isActive ? "var(--cream)" : "var(--wood-light)"}
                    strokeWidth="2"
                  />
                  <circle cx="0" cy="-16" r="5" fill={isActive ? "var(--cream)" : "var(--wood-light)"} />
                </motion.g>
                <text
                  y="24"
                  textAnchor="middle"
                  fontFamily="var(--font-bebas), sans-serif"
                  fontSize="17"
                  letterSpacing="1.5"
                  fill={isActive ? "var(--cream)" : "rgba(248,246,242,0.5)"}
                >
                  {b.area.toUpperCase()}
                </text>
                {/* larger invisible hit area + a11y */}
                <circle r="30" fill="transparent">
                  <title>{b.name}</title>
                </circle>
              </g>
            );
          })}
          <text x="24" y="396" fontSize="11" fill="rgba(248,246,242,0.3)" fontFamily="var(--font-manrope), sans-serif">
            Illustrative map — not to scale
          </text>
        </svg>
      </div>

      {/* branch cards */}
      <ul className="flex flex-col gap-4" aria-label="Branch list">
        {branches.map((b) => {
          const isActive = b.id === activeId;
          return (
            <li key={b.id}>
              <button
                onClick={() => setActiveId(b.id)}
                aria-pressed={isActive}
                className={cn(
                  "w-full rounded-2xl border p-5 text-left transition-all duration-300",
                  isActive
                    ? "border-brand/60 bg-brand/8 shadow-[0_0_24px_rgba(214,33,42,0.12)]"
                    : "border-white/10 bg-coal hover:border-white/25"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl text-cream">{b.name}</h3>
                  {isActive && <Badge tone="red">Selected</Badge>}
                </div>
                <p className="mt-2 flex items-start gap-2 text-sm text-cream/60">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  {b.address}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-semibold text-cream/55">
                  <span className="flex items-center gap-1.5">
                    <Clock3 className="h-3.5 w-3.5 text-wood-light" aria-hidden /> {b.hours}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Table2 className="h-3.5 w-3.5 text-wood-light" aria-hidden /> {b.tableCount} tables
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-wood-light" aria-hidden /> {b.phone}
                  </span>
                </div>
              </button>
            </li>
          );
        })}

        {/* active branch feature list */}
        <li className="rounded-2xl border border-wood/25 bg-wood/8 p-5">
          <p className="text-xs font-extrabold uppercase tracking-widest text-wood-light">
            {active.area} highlights
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-1.5 text-sm text-cream/75 sm:grid-cols-2">
            {active.features.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-wood-light" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-cream/45">Capacity: {active.capacity} players at once</p>
        </li>
      </ul>
    </div>
  );
}
