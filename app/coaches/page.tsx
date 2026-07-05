import type { Metadata } from "next";
import { CoachesGrid } from "@/components/coaches/coaches-grid";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { CourtLines } from "@/components/illustrations/patterns";

export const metadata: Metadata = {
  title: "Coaches",
  description: "Meet SmashPoint's coaching bench — national champions, ITTF-certified trainers and junior development specialists.",
};

export default function CoachesPage() {
  return (
    <>
      <section className="hero-gradient relative overflow-hidden pb-14 pt-[136px]">
        <CourtLines className="absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <Badge tone="red">The coaching bench</Badge>
            <h1 className="mt-4 font-display text-6xl leading-[0.9] text-cream sm:text-7xl">
              SIX COACHES.
              <br />
              <span className="text-brand">ONE STANDARD.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/65">
              Every SmashPoint coach holds an ITTF certification and has competed at divisional level or
              above. Filter by branch or play style to find your match.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16" aria-label="Coach directory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <CoachesGrid />
        </div>
      </section>
    </>
  );
}
