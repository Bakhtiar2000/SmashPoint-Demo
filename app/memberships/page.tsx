import type { Metadata } from "next";
import { Pricing } from "@/components/memberships/pricing";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { CourtLines } from "@/components/illustrations/patterns";

export const metadata: Metadata = {
  title: "Memberships",
  description: "Academy and Indoor Zone membership plans — from pay-and-play hours to the VIP club. Compare features and pricing.",
};

export default function MembershipsPage() {
  return (
    <>
      <section className="hero-gradient relative overflow-hidden pb-12 pt-[136px]">
        <CourtLines className="absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
          <Reveal>
            <Badge tone="red">Memberships</Badge>
            <h1 className="mt-4 font-display text-6xl leading-[0.9] text-cream sm:text-7xl">
              PLAY MORE. <span className="text-brand">PAY SMARTER.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-cream/60">
              One membership works across all three branches. Freeze anytime, transfer free, and earn
              loyalty points on every visit.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16" aria-label="Membership plans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Pricing />
        </div>
      </section>
    </>
  );
}
