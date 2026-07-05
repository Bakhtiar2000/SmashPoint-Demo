"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { coaches } from "@/data/coaches";
import { branches } from "@/data/branches";
import { GeoAvatar } from "@/components/illustrations/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PlayStyle } from "@/types";

const playStyles: PlayStyle[] = ["Offensive", "Defensive", "All-round", "Counter-attack"];

/** Filterable coach directory — pure client-side array filtering. */
export function CoachesGrid() {
  const [branchFilter, setBranchFilter] = useState<string>("all");
  const [styleFilter, setStyleFilter] = useState<string>("all");

  const filtered = useMemo(
    () =>
      coaches.filter(
        (c) =>
          (branchFilter === "all" || c.branchId === branchFilter) &&
          (styleFilter === "all" || c.playStyle === styleFilter)
      ),
    [branchFilter, styleFilter]
  );

  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-1.5 text-xs font-bold transition-all",
      active
        ? "border-brand bg-brand text-white shadow-[0_0_14px_var(--brand-glow)]"
        : "border-white/15 text-cream/60 hover:border-white/35 hover:text-cream"
    );

  return (
    <div>
      <div className="mb-10 space-y-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by branch">
          <span className="mr-1 text-xs font-bold uppercase tracking-widest text-cream/40">Branch</span>
          <button className={chip(branchFilter === "all")} onClick={() => setBranchFilter("all")}>
            All
          </button>
          {branches.map((b) => (
            <button key={b.id} className={chip(branchFilter === b.id)} onClick={() => setBranchFilter(b.id)}>
              {b.area}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by play style">
          <span className="mr-1 text-xs font-bold uppercase tracking-widest text-cream/40">Style</span>
          <button className={chip(styleFilter === "all")} onClick={() => setStyleFilter("all")}>
            All
          </button>
          {playStyles.map((s) => (
            <button key={s} className={chip(styleFilter === s)} onClick={() => setStyleFilter(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((coach) => {
            const branch = branches.find((b) => b.id === coach.branchId);
            return (
              <motion.li
                key={coach.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
              >
                <Link
                  href={`/coaches/${coach.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-coal transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_16px_40px_rgba(214,33,42,0.14)]"
                >
                  <div className="relative">
                    <GeoAvatar
                      spec={coach.avatar}
                      className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.03]"
                      showInitials={false}
                    />
                    <div className="absolute left-3 top-3 flex gap-2">
                      <Badge tone="red">{coach.playStyle}</Badge>
                      {branch && <Badge tone="neutral">{branch.area}</Badge>}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-3xl text-cream group-hover:text-white">{coach.name}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-wood-light">
                      {coach.title}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-cream/55">{coach.specialty}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {coach.certifications.slice(0, 2).map((cert) => (
                        <Badge key={cert} tone="outline" className="text-[10px]">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4 text-sm">
                      <span className="flex items-center gap-3 text-cream/60">
                        <span className="flex items-center gap-1 font-bold text-cream">
                          <Star className="h-4 w-4 fill-wood-light text-wood-light" aria-hidden />
                          {coach.rating}
                        </span>
                        {coach.experienceYears} yrs
                      </span>
                      <span className="flex items-center gap-1 text-xs font-bold text-brand">
                        Profile <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-cream/50">No coaches match those filters — try widening them.</p>
      )}
    </div>
  );
}
