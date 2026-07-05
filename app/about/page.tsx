import type { Metadata } from "next";
import { Flag, HeartHandshake, Target } from "lucide-react";
import { Reveal, RevealGroup, RevealItem, TiltCard } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PlayerScene, SCENE_LABELS, type SceneVariant } from "@/components/illustrations/player-scenes";
import {
  AcIcon,
  BallIcon,
  FloorIcon,
  LightsIcon,
  NetIcon,
  PaddleIcon,
  RobotIcon,
  TableSideIcon,
} from "@/components/illustrations/icons";
import { CourtLines, WoodGrain } from "@/components/illustrations/patterns";
import { inventory } from "@/data/misc";
import type { InventoryItem } from "@/types";

export const metadata: Metadata = {
  title: "About & Facility",
  description: "The SmashPoint story, our mission, and a tour of the equipment and facilities across our three Dhaka arenas.",
};

const equipmentIcons: Record<InventoryItem["icon"], React.ComponentType<{ size?: number; className?: string }>> = {
  paddle: PaddleIcon,
  ball: BallIcon,
  robot: RobotIcon,
  table: TableSideIcon,
  net: NetIcon,
  floor: FloorIcon,
  ac: AcIcon,
  lights: LightsIcon,
};

const values = [
  {
    icon: Target,
    title: "Technique before power",
    body: "Every program is built on fundamentals. We'd rather you hit one clean loop than ten wild smashes — the power comes later, and it comes bigger.",
  },
  {
    icon: HeartHandshake,
    title: "A club, not a counter",
    body: "Members know each other's games, celebrate each other's medals and fill the gallery on finals night. The front desk knows your name by week two.",
  },
  {
    icon: Flag,
    title: "Grow the game in Bangladesh",
    body: "Subsidised junior programs, school partnerships and free community open days. The next national champion is in a classroom right now — we want them at a table.",
  },
];

const gallery: SceneVariant[] = ["rally", "robot", "celebration"];

export default function AboutPage() {
  return (
    <>
      <section className="hero-gradient relative overflow-hidden pb-16 pt-[136px]">
        <CourtLines className="absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <Badge tone="red">Our story</Badge>
            <h1 className="mt-4 font-display text-6xl leading-[0.9] text-cream sm:text-7xl">
              BUILT BY PLAYERS, <span className="text-brand">FOR PLAYERS.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/65">
              SmashPoint started in 2019 as four tables in a Dhanmondi basement, run by two former national
              teammates who were tired of seeing talent fade for lack of a proper hall. Seven years later
              we run three arenas, thirty tables, a full academy and the busiest amateur tournament
              calendar in Bangladesh — and the basement rule still applies: anyone who walks in gets a game.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <PlayerScene variant="serve" className="mx-auto w-full max-w-lg" />
          </Reveal>
        </div>
      </section>

      {/* Mission values */}
      <section className="border-y border-white/8 bg-coal py-24" aria-label="Mission and values">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="What we stand for"
            title={
              <>
                THE SMASHPOINT <span className="text-brand">WAY.</span>
              </>
            }
          />
          <RevealGroup className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <RevealItem key={v.title}>
                <div className="h-full rounded-2xl border border-white/10 bg-ink p-7">
                  <v.icon className="h-8 w-8 text-brand" aria-hidden />
                  <h3 className="mt-4 font-display text-2xl text-cream">{v.title.toUpperCase()}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/60">{v.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Equipment showcase */}
      <section className="section-gradient relative overflow-hidden py-24" aria-label="Equipment and facility">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-[0.06]">
          <WoodGrain className="h-full w-full" opacity={1} />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="The gear"
            title={
              <>
                TOURNAMENT-GRADE <span className="text-brand">EVERYTHING.</span>
              </>
            }
            lead="No wobbly tables, no dead balls, no flickering tube lights. The inventory across our three arenas, in numbers."
          />
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {inventory.map((item) => {
              const Icon = equipmentIcons[item.icon];
              return (
                <RevealItem key={item.id} className="h-full">
                  <TiltCard className="flex h-full flex-col rounded-2xl border border-white/10 bg-coal p-6 transition-colors hover:border-wood/45">
                    <div className="flex items-center justify-between">
                      <span className="rounded-xl border border-white/10 bg-ink p-3 text-cream">
                        <Icon size={34} aria-hidden />
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-3xl text-wood-light">{item.count.toLocaleString()}</span>
                        <Badge tone={item.condition === "New" ? "green" : "neutral"} className="mt-1 text-[10px]">
                          {item.condition}
                        </Badge>
                      </span>
                    </div>
                    <h3 className="mt-4 text-sm font-extrabold text-cream">{item.name}</h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-cream/55">{item.description}</p>
                  </TiltCard>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* Space gallery */}
      <section className="py-24" aria-label="Facility gallery">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Inside the arenas"
            title={
              <>
                WALK THE <span className="text-brand">FLOOR.</span>
              </>
            }
          />
          <RevealGroup className="grid gap-5 md:grid-cols-3">
            {gallery.map((variant) => (
              <RevealItem key={variant} className="group">
                <figure>
                  <div className="overflow-hidden rounded-2xl">
                    <PlayerScene variant={variant} className="transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <figcaption className="mt-3 flex items-center gap-2 text-sm font-semibold text-cream/60">
                    <span className="h-px w-6 bg-brand" aria-hidden />
                    {SCENE_LABELS[variant]}
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-14 text-center">
            <ButtonLink href="/branches" size="lg">
              Visit a branch
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
