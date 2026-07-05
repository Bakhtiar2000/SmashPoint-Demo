"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { academyPlans, membershipComparison, zonePlans } from "@/data/memberships";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { WoodGrain } from "@/components/illustrations/patterns";
import { cn, formatBDT } from "@/lib/utils";
import type { MembershipPlan } from "@/types";

function PlanCard({ plan, yearly }: { plan: MembershipPlan; yearly: boolean }) {
  const isHourly = plan.period.includes("hour");
  const price = yearly && !isHourly ? Math.round((plan.yearlyPrice * 0.9) / 12) : plan.monthlyPrice;
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-3xl border p-7",
        plan.highlighted
          ? "border-brand/60 bg-linear-to-b from-[#2a0c0f] to-coal shadow-[0_0_40px_rgba(214,33,42,0.18)]"
          : "border-white/10 bg-coal"
      )}
    >
      {plan.highlighted && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand via-wood-light to-brand" aria-hidden />
          <Badge tone="red" className="absolute right-5 top-5">
            <Sparkles className="h-3 w-3" aria-hidden /> Popular
          </Badge>
        </>
      )}
      <div className="pointer-events-none absolute -bottom-8 -right-8 h-32 w-40 opacity-[0.07]">
        <WoodGrain className="h-full w-full" opacity={1} />
      </div>

      <h3 className="font-display text-3xl text-cream">{plan.name}</h3>
      <p className="mt-1 text-sm text-cream/50">{plan.tagline}</p>

      <p className="mt-6">
        <motion.span
          key={`${plan.id}-${yearly}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-5xl text-wood-light"
        >
          {formatBDT(price)}
        </motion.span>
        <span className="ml-2 text-xs font-semibold text-cream/40">
          {isHourly ? "per hour" : yearly ? "/mo, billed yearly" : "per month"}
        </span>
      </p>
      {plan.discountNote && (
        <p className="mt-2 inline-flex w-fit rounded-full bg-emerald-500/12 px-3 py-1 text-[11px] font-bold text-emerald-300">
          {plan.discountNote}
          {yearly && !isHourly ? " · extra 10% yearly" : ""}
        </p>
      )}

      <ul className="mt-6 flex-1 space-y-2.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-cream/70">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
            {f}
          </li>
        ))}
      </ul>

      <ButtonLink
        href="/signup"
        variant={plan.highlighted ? "primary" : "outline"}
        className="mt-8 w-full"
      >
        Choose {plan.name}
      </ButtonLink>
    </motion.div>
  );
}

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <div>
      {/* billing toggle */}
      <div className="mb-10 flex items-center justify-center gap-4">
        <span className={cn("text-sm font-bold", !yearly ? "text-cream" : "text-cream/40")}>Monthly</span>
        <button
          role="switch"
          aria-checked={yearly}
          aria-label="Toggle yearly billing"
          onClick={() => setYearly((v) => !v)}
          className={cn(
            "relative h-8 w-16 rounded-full border transition-colors",
            yearly ? "border-brand bg-brand/25" : "border-white/20 bg-white/5"
          )}
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            className={cn(
              "absolute top-1 h-5.5 w-5.5 rounded-full",
              yearly ? "right-1 bg-brand shadow-[0_0_12px_var(--brand-glow)]" : "left-1 bg-cream/70"
            )}
            style={{ width: 22, height: 22, top: 4 }}
          />
        </button>
        <span className={cn("text-sm font-bold", yearly ? "text-cream" : "text-cream/40")}>
          Yearly <span className="text-emerald-400">−10%</span>
        </span>
      </div>

      <Tabs defaultValue="zone">
        <div className="flex justify-center">
          <TabsList aria-label="Membership module">
            <TabsTrigger value="zone">Indoor Zone</TabsTrigger>
            <TabsTrigger value="academy">Academy</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="zone">
          <RevealGroup className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {zonePlans.map((p) => (
              <RevealItem key={p.id} className="h-full">
                <PlanCard plan={p} yearly={yearly} />
              </RevealItem>
            ))}
          </RevealGroup>

          {/* comparison table */}
          <div className="mt-16 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[640px] text-sm">
              <caption className="sr-only">Indoor Zone plan comparison</caption>
              <thead>
                <tr className="bg-smoke text-left text-[11px] uppercase tracking-wider text-cream/50">
                  <th scope="col" className="px-5 py-3.5 font-bold">Feature</th>
                  <th scope="col" className="px-5 py-3.5 font-bold">Pay & Play</th>
                  <th scope="col" className="px-5 py-3.5 font-bold">Monthly Unlimited</th>
                  <th scope="col" className="px-5 py-3.5 font-bold">Premium</th>
                  <th scope="col" className="px-5 py-3.5 font-bold text-wood-light">VIP</th>
                </tr>
              </thead>
              <tbody>
                {membershipComparison.map((row, i) => (
                  <tr key={row.feature} className={cn("border-t border-white/6", i % 2 === 0 ? "bg-black/15" : "")}>
                    <th scope="row" className="px-5 py-3.5 text-left font-semibold text-cream/80">{row.feature}</th>
                    <td className="px-5 py-3.5 text-cream/60">{row.payPlay}</td>
                    <td className="px-5 py-3.5 text-cream/60">{row.monthly}</td>
                    <td className="px-5 py-3.5 text-cream/60">{row.premium}</td>
                    <td className="px-5 py-3.5 font-semibold text-wood-light">{row.vip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="academy">
          <RevealGroup className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {academyPlans.map((p) => (
              <RevealItem key={p.id} className="h-full">
                <PlanCard plan={p} yearly={yearly} />
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-8 text-center text-sm text-cream/45">
            All academy plans include batch training fees. Admission fee (one-time) varies by batch —
            see the <a href="/academy" className="font-semibold text-brand hover:underline">programs page</a>.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
