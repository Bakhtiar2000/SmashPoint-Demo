"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock, Loader2, MapPin, PartyPopper } from "lucide-react";
import { branches } from "@/data/branches";
import { tables, timeSlots } from "@/data/tables";
import type { CourtTable, TableStatus } from "@/types";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, formatBDT, makeBookingRef, simulateRequest } from "@/lib/utils";

const STATUS_STYLES: Record<TableStatus, string> = {
  Available: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500/20",
  Occupied: "border-brand/40 bg-brand/10 text-[#ff7a80] opacity-70",
  Reserved: "border-amber-500/40 bg-amber-500/10 text-amber-300 opacity-70",
  Maintenance: "border-zinc-600/50 bg-zinc-600/10 text-zinc-500 opacity-60",
};

const DOT: Record<TableStatus, string> = {
  Available: "bg-emerald-400",
  Occupied: "bg-brand animate-pulse-soft",
  Reserved: "bg-amber-400",
  Maintenance: "bg-zinc-500",
};

interface Confirmation {
  ref: string;
  table: CourtTable;
  branchName: string;
  date: string;
  time: string;
  duration: number;
  total: number;
}

function nextSevenDays(): { key: string; weekday: string; day: string; label: string }[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
    const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    return {
      key: d.toISOString().slice(0, 10),
      weekday: i === 0 ? "Today" : weekday,
      day: String(d.getDate()),
      label,
    };
  });
}

const steps = ["Branch", "Date & time", "Pick a table", "Confirm"];

export function BookingFlow() {
  const [step, setStep] = useState(0);
  const [branchId, setBranchId] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [duration, setDuration] = useState(1);
  const [tableId, setTableId] = useState<string | null>(null);
  const [gridLoading, setGridLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  // local mutable copy of table statuses — "booking" a table locks it here only
  const [statuses, setStatuses] = useState<Record<string, TableStatus>>(() =>
    Object.fromEntries(tables.map((t) => [t.id, t.status]))
  );

  const days = useMemo(() => nextSevenDays(), []);
  const branch = branches.find((b) => b.id === branchId);
  const branchTables = useMemo(() => tables.filter((t) => t.branchId === branchId), [branchId]);
  const selectedTable = tables.find((t) => t.id === tableId);
  const selectedDay = days.find((d) => d.key === date);
  const total = selectedTable ? selectedTable.hourlyRate * duration : 0;

  function goToStep(next: number) {
    // entering the table grid simulates an availability fetch with a shimmer
    if (next === 2) {
      setGridLoading(true);
      setTimeout(() => setGridLoading(false), 700);
    }
    setStep(next);
  }

  function selectBranch(id: string) {
    setBranchId(id);
    setTableId(null); // tables belong to a branch — clear any stale pick
  }

  const canNext =
    (step === 0 && !!branchId) ||
    (step === 1 && !!date && !!time) ||
    (step === 2 && !!tableId) ||
    step === 3;

  async function confirmBooking() {
    if (!selectedTable || !branch || !selectedDay || !time) return;
    setSubmitting(true);
    await simulateRequest(1100);
    setStatuses((prev) => ({ ...prev, [selectedTable.id]: "Reserved" }));
    setConfirmation({
      ref: makeBookingRef(),
      table: selectedTable,
      branchName: branch.name,
      date: selectedDay.label,
      time,
      duration,
      total,
    });
    setSubmitting(false);
  }

  function reset() {
    setConfirmation(null);
    setStep(0);
    setBranchId(null);
    setDate(null);
    setTime(null);
    setDuration(1);
    setTableId(null);
  }

  if (confirmation) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-dark mx-auto max-w-xl rounded-3xl p-8 text-center sm:p-12"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 ring-2 ring-emerald-400"
        >
          <Check className="h-10 w-10 text-emerald-400" aria-hidden />
        </motion.div>
        <h2 className="mt-6 font-display text-4xl text-cream">TABLE LOCKED IN!</h2>
        <p className="mt-2 text-sm text-cream/60">
          Show this reference at the {confirmation.branchName} front desk.
        </p>
        <p className="mt-6 rounded-2xl border border-dashed border-brand/50 bg-brand/8 py-4 font-display text-4xl tracking-[0.15em] text-brand">
          {confirmation.ref}
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-3 text-left text-sm">
          {[
            ["Table", `${confirmation.table.name} (${confirmation.table.type})`],
            ["Branch", confirmation.branchName],
            ["Date", confirmation.date],
            ["Time", `${confirmation.time} · ${confirmation.duration} hr${confirmation.duration > 1 ? "s" : ""}`],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-white/8 bg-black/25 p-3">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-cream/40">{k}</dt>
              <dd className="mt-0.5 font-semibold text-cream">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 flex items-center justify-between rounded-xl bg-wood/12 px-4 py-3 text-sm font-bold text-wood-light">
          <span>Pay at desk</span>
          <span className="font-display text-2xl">{formatBDT(confirmation.total)}</span>
        </p>
        <p className="mt-5 flex items-center justify-center gap-2 text-xs text-cream/40">
          <PartyPopper className="h-4 w-4" aria-hidden />
          Demo mode — no real booking was created.
        </p>
        <Button onClick={reset} variant="outline" className="mt-6">
          Book another table
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="glass-dark rounded-3xl p-6 sm:p-8">
      {/* stepper */}
      <ol className="flex items-center gap-2" aria-label="Booking steps">
        {steps.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-extrabold transition-colors",
                i < step
                  ? "border-emerald-400 bg-emerald-400 text-ink"
                  : i === step
                    ? "border-brand bg-brand text-white shadow-[0_0_14px_var(--brand-glow)]"
                    : "border-white/20 text-cream/40"
              )}
              aria-current={i === step ? "step" : undefined}
            >
              {i < step ? <Check className="h-4 w-4" aria-hidden /> : i + 1}
            </span>
            <span className={cn("hidden text-xs font-bold sm:block", i === step ? "text-cream" : "text-cream/40")}>
              {label}
            </span>
            {i < steps.length - 1 && <span className="h-px flex-1 bg-white/10" aria-hidden />}
          </li>
        ))}
      </ol>

      <div className="mt-8 min-h-85">
        <AnimatePresence mode="wait">
          {/* STEP 0 — branch */}
          {step === 0 && (
            <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
              <h2 className="font-display text-3xl text-cream">WHERE ARE YOU PLAYING?</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {branches.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => selectBranch(b.id)}
                    className={cn(
                      "rounded-2xl border p-5 text-left transition-all duration-200",
                      branchId === b.id
                        ? "border-brand bg-brand/12 shadow-[0_0_20px_var(--brand-glow)]"
                        : "border-white/12 bg-black/20 hover:border-white/30"
                    )}
                    aria-pressed={branchId === b.id}
                  >
                    <MapPin className={cn("h-6 w-6", branchId === b.id ? "text-brand" : "text-cream/40")} aria-hidden />
                    <p className="mt-3 font-display text-2xl text-cream">{b.area.toUpperCase()}</p>
                    <p className="mt-1 text-xs text-cream/50">{b.tableCount} tables · {b.hours}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 1 — date, time, duration */}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
              <h2 className="flex items-center gap-3 font-display text-3xl text-cream">
                <CalendarDays className="h-7 w-7 text-brand" aria-hidden /> WHEN?
              </h2>
              <div className="scroll-thin mt-5 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Choose a date">
                {days.map((d) => (
                  <button
                    key={d.key}
                    onClick={() => setDate(d.key)}
                    aria-pressed={date === d.key}
                    className={cn(
                      "flex w-16 shrink-0 flex-col items-center rounded-xl border py-3 transition-all",
                      date === d.key
                        ? "border-brand bg-brand/15 text-cream shadow-[0_0_14px_var(--brand-glow)]"
                        : "border-white/12 text-cream/55 hover:border-white/30"
                    )}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider">{d.weekday}</span>
                    <span className="mt-1 font-display text-2xl">{d.day}</span>
                  </button>
                ))}
              </div>

              <h3 className="mt-7 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-cream/50">
                <Clock className="h-4 w-4 text-brand" aria-hidden /> Start time
              </h3>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a start time">
                {timeSlots.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTime(t)}
                    aria-pressed={time === t}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-xs font-bold transition-all",
                      time === t
                        ? "border-brand bg-brand text-white"
                        : "border-white/15 text-cream/60 hover:border-white/35 hover:text-cream"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <h3 className="mt-7 text-sm font-bold uppercase tracking-widest text-cream/50">Duration</h3>
              <div className="mt-3 flex gap-2" role="group" aria-label="Choose duration">
                {[1, 2, 3].map((h) => (
                  <button
                    key={h}
                    onClick={() => setDuration(h)}
                    aria-pressed={duration === h}
                    className={cn(
                      "rounded-xl border px-6 py-3 font-display text-xl transition-all",
                      duration === h
                        ? "border-wood bg-wood/15 text-wood-light"
                        : "border-white/15 text-cream/55 hover:border-white/35"
                    )}
                  >
                    {h} HR{h > 1 ? "S" : ""}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 2 — table grid */}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-3xl text-cream">PICK YOUR TABLE</h2>
                <div className="flex flex-wrap gap-3" aria-hidden>
                  {(Object.keys(DOT) as TableStatus[]).map((s) => (
                    <span key={s} className="flex items-center gap-1.5 text-[11px] font-semibold text-cream/55">
                      <span className={cn("h-2 w-2 rounded-full", DOT[s])} />
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-1 text-xs text-cream/45">
                {branch?.name} · {selectedDay?.label} · {time} · {duration} hr{duration > 1 ? "s" : ""}
              </p>

              {gridLoading ? (
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {Array.from({ length: branchTables.length || 8 }).map((_, i) => (
                    <Skeleton key={i} className="h-24" />
                  ))}
                </div>
              ) : (
                <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {branchTables.map((t) => {
                    const status = statuses[t.id];
                    const bookable = status === "Available";
                    const selected = tableId === t.id;
                    return (
                      <li key={t.id}>
                        <button
                          disabled={!bookable}
                          onClick={() => setTableId(selected ? null : t.id)}
                          aria-pressed={selected}
                          className={cn(
                            "flex h-24 w-full flex-col items-center justify-center gap-1 rounded-xl border text-center transition-all duration-200",
                            STATUS_STYLES[status],
                            !bookable && "cursor-not-allowed",
                            selected && "border-brand bg-brand/20 text-white shadow-[0_0_18px_var(--brand-glow)] scale-[1.03]"
                          )}
                        >
                          <span className={cn("h-2.5 w-2.5 rounded-full", selected ? "bg-brand" : DOT[status])} aria-hidden />
                          <span className="text-sm font-extrabold">{t.name}</span>
                          <span className="text-[10px] opacity-75">
                            {t.type} · {formatBDT(t.hourlyRate)}/hr
                          </span>
                          <span className="sr-only">{status}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </motion.div>
          )}

          {/* STEP 3 — summary */}
          {step === 3 && selectedTable && branch && (
            <motion.div key="s3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
              <h2 className="font-display text-3xl text-cream">CONFIRM YOUR SESSION</h2>
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
                {[
                  ["Branch", branch.name],
                  ["Table", `${selectedTable.name} — ${selectedTable.type}`],
                  ["Date", selectedDay?.label ?? ""],
                  ["Start", `${time}`],
                  ["Duration", `${duration} hour${duration > 1 ? "s" : ""}`],
                  ["Rate", `${formatBDT(selectedTable.hourlyRate)} / hour`],
                ].map(([k, v], i) => (
                  <div key={k} className={cn("flex items-center justify-between px-5 py-3.5 text-sm", i % 2 === 0 ? "bg-black/25" : "bg-black/10")}>
                    <span className="font-semibold text-cream/50">{k}</span>
                    <span className="font-bold text-cream">{v}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between border-t border-brand/30 bg-brand/10 px-5 py-4">
                  <span className="text-sm font-extrabold uppercase tracking-widest text-cream/70">Total</span>
                  <span className="font-display text-3xl text-brand">{formatBDT(total)}</span>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-cream/45">
                Payment is collected at the branch (cash, card, bKash or Nagad). Free cancellation up to 4
                hours before your slot. Demo mode — nothing is actually reserved.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* nav buttons */}
      <div className="mt-8 flex items-center justify-between border-t border-white/8 pt-6">
        <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0 || submitting}>
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back
        </Button>
        {step < 3 ? (
          <Button onClick={() => goToStep(step + 1)} disabled={!canNext}>
            Continue <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        ) : (
          <Button onClick={confirmBooking} disabled={submitting} className="min-w-45">
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Locking table…
              </>
            ) : (
              <>Confirm booking</>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
