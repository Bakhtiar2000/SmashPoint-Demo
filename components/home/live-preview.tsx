"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { tables } from "@/data/tables";
import { branches } from "@/data/branches";
import type { TableStatus } from "@/types";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const STATUS_STYLES: Record<TableStatus, { dot: string; chip: string; label: string }> = {
  Available: { dot: "bg-emerald-400", chip: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300", label: "Available" },
  Occupied: { dot: "bg-brand", chip: "border-brand/40 bg-brand/10 text-[#ff7a80]", label: "Occupied" },
  Reserved: { dot: "bg-amber-400", chip: "border-amber-500/40 bg-amber-500/10 text-amber-300", label: "Reserved" },
  Maintenance: { dot: "bg-zinc-500", chip: "border-zinc-500/40 bg-zinc-500/10 text-zinc-400", label: "Maintenance" },
};

/**
 * Mock "live" availability preview for the home page. A timer randomly flips
 * a non-maintenance table between statuses every few seconds so the grid
 * feels alive — all purely client-side.
 */
export function LiveAvailabilityPreview() {
  const gulshanTables = useMemo(() => tables.filter((t) => t.branchId === "br-gulshan"), []);
  const [statuses, setStatuses] = useState<Record<string, TableStatus>>(() =>
    Object.fromEntries(gulshanTables.map((t) => [t.id, t.status]))
  );

  useEffect(() => {
    const cycle: TableStatus[] = ["Available", "Occupied", "Reserved", "Available"];
    const timer = setInterval(() => {
      setStatuses((prev) => {
        const candidates = gulshanTables.filter((t) => prev[t.id] !== "Maintenance");
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        const next = cycle[Math.floor(Math.random() * cycle.length)];
        return { ...prev, [pick.id]: next };
      });
    }, 3200);
    return () => clearInterval(timer);
  }, [gulshanTables]);

  const availableCount = Object.values(statuses).filter((s) => s === "Available").length;

  return (
    <div className="glass-dark overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 px-5 py-4">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold text-cream">
            <span className="relative flex h-2.5 w-2.5" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Live — {branches[0].name}
          </p>
          <p className="mt-0.5 text-xs text-cream/50">
            {availableCount} of {gulshanTables.length} tables free right now
          </p>
        </div>
        <div className="flex flex-wrap gap-2" aria-hidden>
          {(Object.keys(STATUS_STYLES) as TableStatus[]).map((s) => (
            <span key={s} className="flex items-center gap-1.5 text-[11px] font-semibold text-cream/55">
              <span className={cn("h-2 w-2 rounded-full", STATUS_STYLES[s].dot)} />
              {s}
            </span>
          ))}
        </div>
      </div>

      <ul className="grid grid-cols-3 gap-2.5 p-5 sm:grid-cols-4 md:grid-cols-6">
        {gulshanTables.map((t) => {
          const status = statuses[t.id];
          const style = STATUS_STYLES[status];
          return (
            <motion.li
              key={t.id}
              layout
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center transition-colors duration-500",
                style.chip
              )}
            >
              <motion.span
                key={status}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={cn("h-2.5 w-2.5 rounded-full", style.dot, status === "Occupied" && "animate-pulse-soft")}
                aria-hidden
              />
              <span className="text-xs font-bold">{t.name}</span>
              <span className="sr-only">{status}</span>
              <span className="text-[10px] opacity-70">{t.type}</span>
            </motion.li>
          );
        })}
      </ul>

      <div className="border-t border-white/8 px-5 py-4 text-center">
        <ButtonLink href="/booking" variant="ghost" size="sm" className="text-brand hover:text-white">
          Open full booking flow <ArrowRight className="h-4 w-4" aria-hidden />
        </ButtonLink>
      </div>
    </div>
  );
}
