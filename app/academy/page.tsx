import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, Medal, Swords, UserPlus, Users } from "lucide-react";
import { batches } from "@/data/batches";
import { coaches, getCoachById } from "@/data/coaches";
import { getBranch } from "@/data/branches";
import { Reveal, RevealGroup, RevealItem, TiltCard } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { GeoAvatar } from "@/components/illustrations/avatar";
import { PerformanceShowcase } from "@/components/academy/performance-showcase";
import { CourtLines } from "@/components/illustrations/patterns";
import { PlayerScene } from "@/components/illustrations/player-scenes";
import { formatBDT } from "@/lib/utils";
import type { SkillLevel } from "@/types";

export const metadata: Metadata = {
  title: "Academy",
  description:
    "Structured table tennis training in Dhaka — beginner to advanced batches, championship coaches, and monthly performance tracking.",
};

const levelTone: Record<SkillLevel, "green" | "amber" | "red"> = {
  Beginner: "green",
  Intermediate: "amber",
  Advanced: "red",
};

const steps = [
  {
    icon: UserPlus,
    title: "Admission",
    body: "Sign up online or at any branch. Your first class is free — come meet the coaches.",
  },
  {
    icon: ClipboardCheck,
    title: "Skill assessment",
    body: "A 20-minute on-table assessment scores your fundamentals and match sense.",
  },
  {
    icon: Users,
    title: "Batch assignment",
    body: "We place you in the batch that fits your level, age and schedule — transfers are free.",
  },
  {
    icon: Swords,
    title: "Structured training",
    body: "Coached sessions, monthly skill radar updates and ranked internal sparring ladders.",
  },
  {
    icon: Medal,
    title: "Tournaments",
    body: "Compete in internal medal days, then the open circuit with squad support behind you.",
  },
];

export default function AcademyPage() {
  return (
    <>
      {/* Page hero */}
      <section className="hero-gradient relative overflow-hidden pb-16 pt-[136px]">
        <CourtLines className="absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <Reveal>
              <Badge tone="red">SmashPoint Academy</Badge>
              <h1 className="mt-4 font-display text-6xl leading-[0.9] text-cream sm:text-7xl">
                TRAIN LIKE IT&apos;S <span className="text-brand">MATCH POINT.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/65">
                Nine batches across three branches, run by coaches who&apos;ve stood on national podiums.
                Every student gets a level assessment, a structured curriculum and measurable progress —
                not just table time.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/signup" size="lg">
                  Book free first class
                </ButtonLink>
                <ButtonLink href="/coaches" variant="outline" size="lg">
                  Meet the coaches
                </ButtonLink>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <PlayerScene variant="forehand" className="mx-auto w-full max-w-lg" />
          </Reveal>
        </div>
      </section>

      {/* How it works timeline */}
      <section className="border-y border-white/8 bg-coal py-24" aria-label="How the academy works">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="The pathway"
            title={
              <>
                FROM FIRST RALLY TO <span className="text-brand">FINAL TABLE.</span>
              </>
            }
          />
          <RevealGroup className="relative grid gap-8 md:grid-cols-5">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-linear-to-r from-transparent via-brand/40 to-transparent md:block" aria-hidden />
            {steps.map((step, i) => (
              <RevealItem key={step.title} className="relative text-center md:text-left">
                <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/35 bg-ink text-brand md:mx-0">
                  <step.icon className="h-6 w-6" aria-hidden />
                </div>
                <p className="mt-4 text-xs font-extrabold uppercase tracking-widest text-wood-light">Step {i + 1}</p>
                <h3 className="mt-1 font-display text-2xl text-cream">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/55">{step.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Batches */}
      <section className="section-gradient py-24" aria-label="Training batches">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Programs"
            title={
              <>
                FIND YOUR <span className="text-brand">BATCH.</span>
              </>
            }
            lead="Beginner, intermediate and advanced groups at every branch — each capped small so nobody waits for table time."
          />
          <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {batches.map((batch) => {
              const coach = getCoachById(batch.coachId);
              const branch = getBranch(batch.branchId);
              const spotsLeft = batch.capacity - batch.enrolled;
              return (
                <RevealItem key={batch.id}>
                  <TiltCard className="flex h-full flex-col rounded-2xl border border-white/10 bg-coal p-6 transition-colors hover:border-brand/40">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-3xl text-cream">{batch.name}</h3>
                        <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-cream/45">
                          {branch.area} · {batch.schedule} · {batch.time}
                        </p>
                      </div>
                      <Badge tone={levelTone[batch.level]}>{batch.level}</Badge>
                    </div>

                    <p className="mt-4 flex-1 text-sm leading-relaxed text-cream/60">{batch.description}</p>

                    <ul className="mt-4 space-y-1.5 text-xs text-cream/60">
                      {batch.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-wood-light" aria-hidden />
                          {h}
                        </li>
                      ))}
                    </ul>

                    {/* capacity meter */}
                    <div className="mt-5">
                      <div className="flex justify-between text-[11px] font-semibold text-cream/50">
                        <span>
                          {batch.enrolled}/{batch.capacity} enrolled
                        </span>
                        <span className={spotsLeft <= 2 ? "text-brand" : "text-emerald-400"}>
                          {spotsLeft === 0 ? "Waitlist only" : `${spotsLeft} spots left`}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/8">
                        <div
                          className="h-full rounded-full bg-linear-to-r from-brand-deep to-brand"
                          style={{ width: `${(batch.enrolled / batch.capacity) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                      {coach && (
                        <Link href={`/coaches/${coach.slug}`} className="group flex items-center gap-2.5">
                          <GeoAvatar spec={coach.avatar} className="h-9 w-9" showInitials={false} />
                          <span className="text-xs">
                            <span className="block font-bold text-cream group-hover:text-brand">{coach.name}</span>
                            <span className="text-cream/45">Coach</span>
                          </span>
                        </Link>
                      )}
                      <p className="text-right">
                        <span className="font-display text-2xl text-wood-light">{formatBDT(batch.monthlyFee)}</span>
                        <span className="block text-[10px] uppercase tracking-wider text-cream/40">per month</span>
                      </p>
                    </div>
                  </TiltCard>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* Performance tracking showcase */}
      <section className="py-24" aria-label="Performance tracking">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.25fr]">
            <SectionHeading
              align="left"
              eyebrow="Performance tracking"
              title={
                <>
                  PROGRESS YOU CAN <span className="text-brand">SEE.</span>
                </>
              }
              lead="Every month your coach scores six core skills and updates your club rating. Students and parents watch the radar grow — here's a live sample from one of our Spin Lab players."
              className="mb-0"
            />
            <Reveal delay={0.1}>
              <PerformanceShowcase />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Coaches grid teaser */}
      <section className="border-t border-white/8 bg-coal py-24" aria-label="Academy coaches">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Your corner team"
            title={
              <>
                COACHED BY <span className="text-brand">PEDIGREE.</span>
              </>
            }
          />
          <RevealGroup className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {coaches.map((coach) => (
              <RevealItem key={coach.id}>
                <Link
                  href={`/coaches/${coach.slug}`}
                  className="group block rounded-2xl border border-white/10 bg-ink p-4 text-center transition-all hover:-translate-y-1 hover:border-brand/40"
                >
                  <GeoAvatar spec={coach.avatar} className="mx-auto w-full max-w-[110px]" showInitials={false} />
                  <p className="mt-3 text-sm font-bold text-cream group-hover:text-brand">{coach.name}</p>
                  <p className="mt-0.5 text-[11px] text-cream/45">{coach.experienceYears} yrs experience</p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-10 text-center">
            <ButtonLink href="/coaches" variant="outline">
              Full coach profiles <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
