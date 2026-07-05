import type { Metadata } from "next";
import Link from "next/link";
import {
  Bell,
  CalendarDays,
  CreditCard,
  Gift,
  MapPin,
  Sparkles,
  Ticket,
  Trophy,
  Wallet,
} from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { GeoAvatar } from "@/components/illustrations/avatar";
import { PerformanceShowcase } from "@/components/academy/performance-showcase";
import { LoyaltyRing } from "@/components/dashboard/loyalty-ring";
import { CourtLines } from "@/components/illustrations/patterns";
import { demoBookings, demoNotifications, demoPayments, demoStudent } from "@/data/misc";
import { batches } from "@/data/batches";
import { getBranch } from "@/data/branches";
import { getCoachById } from "@/data/coaches";
import { cn, formatBDT } from "@/lib/utils";
import type { DashboardNotification } from "@/types";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Demo member dashboard — classes, bookings, attendance, performance and loyalty points with mock data.",
};

const notificationIcons: Record<DashboardNotification["type"], React.ComponentType<{ className?: string }>> = {
  class: CalendarDays,
  payment: CreditCard,
  tournament: Trophy,
  booking: Ticket,
  loyalty: Gift,
};

export default function DashboardPage() {
  const student = demoStudent;
  const batch = batches.find((b) => b.id === student.batchId)!;
  const coach = getCoachById(batch.coachId);
  const nextBooking = demoBookings.find((b) => b.status === "Confirmed");
  const duePayment = demoPayments.find((p) => p.status === "Due");

  return (
    <div className="relative min-h-screen pt-[72px]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 hero-gradient" aria-hidden />
      <CourtLines className="pointer-events-none absolute inset-x-0 top-0 h-72" />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {/* header */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <GeoAvatar spec={student.avatar} className="h-16 w-16" showInitials={false} />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cream/45">Member dashboard · demo</p>
                <h1 className="font-display text-4xl leading-none text-cream sm:text-5xl">
                  HEY, {student.name.split(" ")[0].toUpperCase()}!
                </h1>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <Badge tone="red">{student.level}</Badge>
                  <Badge tone="green">{student.status}</Badge>
                  <Badge tone="wood">Monthly Unlimited member</Badge>
                </div>
              </div>
            </div>
            <ButtonLink href="/booking" size="sm">
              <Ticket className="h-4 w-4" aria-hidden /> New booking
            </ButtonLink>
          </div>
        </Reveal>

        {/* top widgets */}
        <RevealGroup className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {/* next class */}
          <RevealItem className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-coal p-6">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-cream/45">
                <CalendarDays className="h-4 w-4 text-brand" aria-hidden /> Next class
              </p>
              <h2 className="mt-3 font-display text-3xl text-cream">{batch.name.toUpperCase()}</h2>
              <p className="mt-1 text-sm text-cream/60">Tomorrow · {batch.time}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-cream/45">
                <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden />
                {getBranch(batch.branchId).name}
              </p>
              {coach && (
                <Link href={`/coaches/${coach.slug}`} className="group mt-auto flex items-center gap-2.5 pt-4">
                  <GeoAvatar spec={coach.avatar} className="h-8 w-8" showInitials={false} />
                  <span className="text-xs font-semibold text-cream/60 group-hover:text-brand">
                    Coach {coach.name}
                  </span>
                </Link>
              )}
            </div>
          </RevealItem>

          {/* next booking */}
          <RevealItem className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-coal p-6">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-cream/45">
                <Ticket className="h-4 w-4 text-brand" aria-hidden /> Upcoming booking
              </p>
              {nextBooking ? (
                <>
                  <h2 className="mt-3 font-display text-3xl text-cream">{nextBooking.date.toUpperCase()}</h2>
                  <p className="mt-1 text-sm text-cream/60">
                    {nextBooking.time} · {nextBooking.durationHours} hrs · {getBranch(nextBooking.branchId).area}
                  </p>
                  <p className="mt-3 inline-flex w-fit rounded-lg border border-dashed border-brand/40 bg-brand/8 px-3 py-1.5 font-mono text-sm font-bold tracking-widest text-brand">
                    {nextBooking.ref}
                  </p>
                  <p className="mt-auto pt-4 text-xs text-cream/45">Pay at desk: {formatBDT(nextBooking.amount)}</p>
                </>
              ) : (
                <p className="mt-3 text-sm text-cream/50">No bookings yet.</p>
              )}
            </div>
          </RevealItem>

          {/* attendance */}
          <RevealItem className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-coal p-6">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-cream/45">
                <Sparkles className="h-4 w-4 text-brand" aria-hidden /> Attendance
              </p>
              <p className="mt-3 font-display text-5xl text-emerald-400">{student.attendanceRate}%</p>
              <p className="mt-1 text-sm text-cream/60">last 6 months</p>
              <div className="mt-4 flex items-end gap-1.5" aria-hidden>
                {student.progress.map((m) => (
                  <div key={m.month} className="flex flex-1 flex-col items-center gap-1">
                    <div className="flex h-16 w-full items-end overflow-hidden rounded bg-white/6">
                      <div
                        className={cn("w-full rounded-t", m.attendance >= 90 ? "bg-emerald-400/80" : "bg-wood-light/70")}
                        style={{ height: `${m.attendance}%` }}
                      />
                    </div>
                    <span className="text-[9px] font-bold text-cream/40">{m.month}</span>
                  </div>
                ))}
              </div>
              <p className="mt-auto pt-3 text-xs text-cream/45">Present 44 · Late 3 · Absent 4</p>
            </div>
          </RevealItem>

          {/* loyalty */}
          <RevealItem className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-wood/25 bg-linear-to-b from-[#221607] to-coal p-6">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-wood-light">
                <Gift className="h-4 w-4" aria-hidden /> Loyalty points
              </p>
              <LoyaltyRing points={1620} nextTier={2000} tierName="Silver" />
              <p className="mt-2 text-center text-xs leading-relaxed text-cream/50">
                Earn 10 pts per booked hour and 50 per tournament match. Redeem for table hours and pro-shop
                gear.
              </p>
            </div>
          </RevealItem>
        </RevealGroup>

        {/* performance + notifications */}
        <div className="mt-10 grid gap-8 xl:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <h2 className="mb-4 font-display text-3xl text-cream">
              YOUR <span className="text-brand">PROGRESS</span>
            </h2>
            <PerformanceShowcase />
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="mb-4 flex items-center gap-3 font-display text-3xl text-cream">
              <Bell className="h-6 w-6 text-brand" aria-hidden /> NOTIFICATIONS
            </h2>
            <ul className="space-y-3">
              {demoNotifications.map((n) => {
                const Icon = notificationIcons[n.type];
                return (
                  <li
                    key={n.id}
                    className={cn(
                      "flex gap-3.5 rounded-2xl border p-4",
                      n.unread ? "border-brand/30 bg-brand/6" : "border-white/8 bg-coal"
                    )}
                  >
                    <span className={cn("mt-0.5 rounded-lg p-2", n.unread ? "bg-brand/15 text-brand" : "bg-white/6 text-cream/50")}>
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center justify-between gap-2 text-sm font-bold text-cream">
                        {n.title}
                        {n.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-brand" aria-label="unread" />}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-cream/55">{n.body}</p>
                      <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-cream/35">{n.time}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* payments + bookings history */}
        <div className="mt-12 grid gap-8 xl:grid-cols-2">
          <Reveal>
            <h2 className="mb-4 flex items-center gap-3 font-display text-3xl text-cream">
              <Wallet className="h-6 w-6 text-brand" aria-hidden /> PAYMENTS
            </h2>
            {duePayment && (
              <p className="mb-4 flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/8 px-4 py-3 text-sm">
                <span className="font-semibold text-amber-300">{duePayment.description}</span>
                <span className="font-display text-xl text-amber-300">{formatBDT(duePayment.amount)}</span>
              </p>
            )}
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[480px] text-sm">
                <caption className="sr-only">Payment history</caption>
                <thead>
                  <tr className="bg-smoke text-left text-[11px] uppercase tracking-wider text-cream/50">
                    <th scope="col" className="px-4 py-3 font-bold">Date</th>
                    <th scope="col" className="px-4 py-3 font-bold">Description</th>
                    <th scope="col" className="px-4 py-3 font-bold">Method</th>
                    <th scope="col" className="px-4 py-3 text-right font-bold">Amount</th>
                    <th scope="col" className="px-4 py-3 text-right font-bold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {demoPayments.map((p) => (
                    <tr key={p.id} className="border-t border-white/6">
                      <td className="px-4 py-3 whitespace-nowrap text-cream/60">{p.date}</td>
                      <td className="px-4 py-3 font-semibold text-cream/85">{p.description}</td>
                      <td className="px-4 py-3 text-cream/55">{p.method}</td>
                      <td className="px-4 py-3 text-right font-bold text-cream">{formatBDT(p.amount)}</td>
                      <td className="px-4 py-3 text-right">
                        <Badge tone={p.status === "Paid" ? "green" : p.status === "Due" ? "amber" : "neutral"} className="text-[10px]">
                          {p.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mb-4 flex items-center gap-3 font-display text-3xl text-cream">
              <Ticket className="h-6 w-6 text-brand" aria-hidden /> BOOKING HISTORY
            </h2>
            <ul className="space-y-3">
              {demoBookings.map((b) => (
                <li
                  key={b.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/8 bg-coal px-5 py-4"
                >
                  <div>
                    <p className="font-mono text-sm font-bold tracking-widest text-cream">{b.ref}</p>
                    <p className="mt-0.5 text-xs text-cream/50">
                      {b.date} · {b.time} · {b.durationHours} hr{b.durationHours > 1 ? "s" : ""} ·{" "}
                      {getBranch(b.branchId).area}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-cream/75">{formatBDT(b.amount)}</span>
                    <Badge
                      tone={b.status === "Confirmed" ? "green" : b.status === "Completed" ? "neutral" : "red"}
                      className="text-[10px]"
                    >
                      {b.status}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl border border-wood/25 bg-wood/8 px-4 py-3 text-center text-xs text-wood-light">
              Demo dashboard — every number on this page is mock data.
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
