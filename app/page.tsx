import Link from "next/link";
import { ArrowRight, CalendarDays, GraduationCap, MapPin, Ticket, Zap } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { LiveAvailabilityPreview } from "@/components/home/live-preview";
import { CoachesCarousel } from "@/components/home/coaches-carousel";
import { Testimonials } from "@/components/home/testimonials";
import { Counter, Reveal, RevealGroup, RevealItem, TiltCard } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlayerScene, SCENE_LABELS, type SceneVariant } from "@/components/illustrations/player-scenes";
import { PaddleIcon, TableTopIcon, TrophyIcon } from "@/components/illustrations/icons";
import { CourtLines, WoodGrain } from "@/components/illustrations/patterns";
import { stats } from "@/data/misc";
import { tournaments } from "@/data/tournaments";
import { academyPlans, zonePlans } from "@/data/memberships";
import { formatBDT } from "@/lib/utils";

const statItems = [
  { label: "Students trained", value: stats.studentsTrained, suffix: "+" },
  { label: "Branches in Dhaka", value: stats.branches, suffix: "" },
  { label: "Pro coaches", value: stats.coaches, suffix: "" },
  { label: "Tournaments hosted", value: stats.tournamentsHosted, suffix: "+" },
  { label: "Tables citywide", value: stats.tablesAvailable, suffix: "" },
  { label: "Member satisfaction", value: stats.satisfactionRate, suffix: "%" },
];

const galleryOrder: SceneVariant[] = ["serve", "forehand", "rally", "backhand", "robot", "celebration"];

export default function HomePage() {
  const featuredTournament = tournaments.find((t) => t.status === "Registration Open") ?? tournaments[0];
  const teaserPlans = [academyPlans[2], zonePlans[1], zonePlans[3]];

  return (
    <>
      <Hero />

      {/* Stats counter bar */}
      <section className="relative border-y border-white/8 bg-coal" aria-label="Academy statistics">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-8 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:grid-cols-6">
          {statItems.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="text-center">
              <p className="font-display text-4xl text-brand sm:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-cream/50">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Two modules */}
      <section className="section-gradient relative overflow-hidden py-24" aria-label="Our two modules">
        <CourtLines className="absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Two ways to play"
            title={
              <>
                ONE ROOF. <span className="text-brand">TWO ARENAS.</span>
              </>
            }
            lead="Serious structured training or walk-in smash sessions — SmashPoint runs both, side by side."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <TiltCard className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#26090b] via-coal to-ink p-8 sm:p-10">
                <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-brand/15 blur-2xl transition-all duration-500 group-hover:bg-brand/25" aria-hidden />
                <GraduationCap className="h-10 w-10 text-brand" aria-hidden />
                <h3 className="mt-6 font-display text-4xl text-cream">THE ACADEMY</h3>
                <p className="mt-3 max-w-md leading-relaxed text-cream/60">
                  Structured batches from first rally to national circuit. Skill assessments, performance
                  tracking, video analysis and a coaching team with championship pedigree.
                </p>
                <ul className="mt-6 space-y-2 text-sm text-cream/70">
                  {["Beginner → Advanced batches", "Monthly skill radar & progress reports", "Tournament squad pathway"].map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/academy" className="mt-8">
                  Explore programs <ArrowRight className="h-4 w-4" aria-hidden />
                </ButtonLink>
              </TiltCard>
            </Reveal>
            <Reveal delay={0.12}>
              <TiltCard className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#221607] via-coal to-ink p-8 sm:p-10">
                <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-wood/20 blur-2xl transition-all duration-500 group-hover:bg-wood/30" aria-hidden />
                <Zap className="h-10 w-10 text-wood-light" aria-hidden />
                <h3 className="mt-6 font-display text-4xl text-cream">THE INDOOR ZONE</h3>
                <p className="mt-3 max-w-md leading-relaxed text-cream/60">
                  30 tables, live availability, online booking and hourly play. Rackets at the desk, robot
                  lanes for solo drills, and open-play nights every week.
                </p>
                <ul className="mt-6 space-y-2 text-sm text-cream/70">
                  {["Live table availability grid", "Book online in under a minute", "Hourly, monthly & VIP passes"].map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-wood-light" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/booking" variant="wood" className="mt-8">
                  Book a table <ArrowRight className="h-4 w-4" aria-hidden />
                </ButtonLink>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Live availability preview */}
      <section className="relative py-24" aria-label="Live table availability">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Real-time zone"
              title={
                <>
                  SEE A FREE TABLE. <span className="text-brand">TAKE IT.</span>
                </>
              }
              lead="Every table across all three branches reports its status live. Green means play — lock it from your phone before someone beats you to it."
              className="mb-6"
            />
            <RevealGroup className="space-y-4">
              {[
                { icon: TableTopIcon, text: "Color-coded grid: available, occupied, reserved, maintenance" },
                { icon: CalendarDays, text: "Book up to 7 days ahead, 1–3 hour sessions" },
                { icon: Ticket, text: "Walk-ins welcome when the grid shows green" },
              ].map(({ icon: Icon, text }) => (
                <RevealItem key={text} className="flex items-center gap-4">
                  <span className="rounded-xl border border-white/10 bg-coal p-2.5 text-cream">
                    <Icon size={26} aria-hidden />
                  </span>
                  <p className="text-sm text-cream/70">{text}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
          <Reveal delay={0.1}>
            <LiveAvailabilityPreview />
          </Reveal>
        </div>
      </section>

      {/* Featured coaches */}
      <section className="section-gradient border-y border-white/8 py-24" aria-label="Featured coaches">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              align="left"
              eyebrow="The coaching bench"
              title={
                <>
                  LEARN FROM <span className="text-brand">CHAMPIONS.</span>
                </>
              }
              className="mb-8"
            />
            <Reveal className="mb-8">
              <ButtonLink href="/coaches" variant="outline" size="sm">
                All coaches <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </Reveal>
          </div>
          <CoachesCarousel />
        </div>
      </section>

      {/* Membership teaser */}
      <section className="relative overflow-hidden py-24" aria-label="Membership highlights">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Memberships"
            title={
              <>
                PICK YOUR <span className="text-brand">GAME PLAN.</span>
              </>
            }
            lead="From pay-and-play hours to the VIP club with your own reserved window. Academy and Indoor Zone plans for every kind of player."
          />
          <RevealGroup className="grid gap-6 md:grid-cols-3">
            {teaserPlans.map((plan) => (
              <RevealItem key={plan.id}>
                <Link
                  href="/memberships"
                  className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-coal p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-wood/50"
                >
                  {plan.highlighted && (
                    <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand via-wood-light to-brand" aria-hidden />
                  )}
                  <Badge tone={plan.module === "Academy" ? "red" : "wood"}>{plan.module}</Badge>
                  <h3 className="mt-4 font-display text-3xl text-cream">{plan.name}</h3>
                  <p className="mt-1 text-sm text-cream/50">{plan.tagline}</p>
                  <p className="mt-5 font-display text-4xl text-wood-light">
                    {formatBDT(plan.monthlyPrice)}
                    <span className="ml-1 font-sans text-xs font-semibold text-cream/40">{plan.period}</span>
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-cream/65">
                    {plan.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 flex items-center gap-1.5 text-sm font-bold text-brand">
                    Compare all plans
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Tournament banner */}
      <section className="relative overflow-hidden" aria-label="Upcoming tournament">
        <div className="absolute inset-0 bg-linear-to-r from-brand-deep via-[#8f0c20] to-ink" aria-hidden />
        <CourtLines className="absolute inset-0" opacity={0.12} />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <Reveal className="flex items-start gap-5">
            <span className="hidden rounded-2xl bg-black/25 p-4 sm:block">
              <TrophyIcon size={56} className="text-cream" aria-hidden />
            </span>
            <div>
              <Badge className="border-white/25 bg-black/25 text-cream">Registration open</Badge>
              <h2 className="mt-3 font-display text-4xl leading-none text-white sm:text-5xl">
                {featuredTournament.name.toUpperCase()}
              </h2>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" aria-hidden /> {featuredTournament.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" aria-hidden /> {featuredTournament.venue}
                </span>
              </p>
              <p className="mt-2 text-sm font-semibold text-white/90">
                {formatBDT(featuredTournament.prizePool)} prize pool · {featuredTournament.registered}/
                {featuredTournament.maxPlayers} spots taken
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <ButtonLink
              href={`/tournaments/${featuredTournament.slug}`}
              size="lg"
              className="bg-white text-ink hover:bg-cream"
            >
              View draw & register <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24" aria-label="Member testimonials">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Word on the floor"
            title={
              <>
                PLAYERS <span className="text-brand">TALK.</span>
              </>
            }
          />
          <Testimonials />
        </div>
      </section>

      {/* Editorial gallery strip */}
      <section className="border-t border-white/8 bg-coal py-24" aria-label="Gallery">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Life at SmashPoint"
            title={
              <>
                THE <span className="text-brand">HIGHLIGHT REEL.</span>
              </>
            }
          />
          <RevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryOrder.map((variant) => (
              <RevealItem key={variant} className="group">
                <figure className="overflow-hidden rounded-2xl transition-transform duration-300 group-hover:-translate-y-1">
                  <PlayerScene variant={variant} className="transition-transform duration-500 group-hover:scale-[1.02]" />
                  <figcaption className="mt-3 flex items-center gap-2 text-sm font-semibold text-cream/60">
                    <span className="h-px w-6 bg-brand" aria-hidden />
                    {SCENE_LABELS[variant]}
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden py-28" aria-label="Join SmashPoint">
        <div className="absolute inset-0 hero-gradient" aria-hidden />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-[120%] -translate-x-1/2 opacity-20">
          <WoodGrain className="h-full w-full" opacity={1} />
        </div>
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <PaddleIcon size={64} className="mx-auto text-cream" aria-hidden />
            <h2 className="mt-6 font-display text-5xl leading-[0.95] text-cream sm:text-7xl">
              YOUR TABLE IS <span className="text-brand">WAITING.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-cream/60">
              First academy class free. First indoor session half price. The only thing missing is you.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/signup" size="lg">
                Join SmashPoint
              </ButtonLink>
              <ButtonLink href="/booking" variant="outline" size="lg">
                Book a Table
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
