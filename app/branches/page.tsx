import type { Metadata } from "next";
import { BranchMap } from "@/components/branches/branch-map";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { CourtLines } from "@/components/illustrations/patterns";

export const metadata: Metadata = {
  title: "Branches",
  description: "Three SmashPoint locations across Dhaka — Gulshan, Dhanmondi and Uttara. Hours, addresses and facilities.",
};

export default function BranchesPage() {
  return (
    <>
      <section className="hero-gradient relative overflow-hidden pb-12 pt-[136px]">
        <CourtLines className="absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <Badge tone="red">Locations</Badge>
            <h1 className="mt-4 font-display text-6xl leading-[0.9] text-cream sm:text-7xl">
              THREE ARENAS. <span className="text-brand">ONE CITY.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/65">
              Gulshan, Dhanmondi and Uttara — every branch runs the same coaching curriculum, the same
              booking system and honours the same membership. Play wherever the day takes you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16" aria-label="Branch map and details">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal delay={0.1}>
            <BranchMap />
          </Reveal>
          <Reveal className="mt-14 text-center">
            <p className="text-sm text-cream/50">Ready to visit? Your first academy class is free at any branch.</p>
            <div className="mt-4 flex justify-center gap-3">
              <ButtonLink href="/booking">Book a table</ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact us
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
