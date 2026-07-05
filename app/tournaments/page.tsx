import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import { rankings, tournaments } from "@/data/tournaments";
import { Reveal, RevealGroup, RevealItem, TiltCard } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { GeoAvatar } from "@/components/illustrations/avatar";
import { TrophyIcon } from "@/components/illustrations/icons";
import { CourtLines } from "@/components/illustrations/patterns";
import { formatBDT } from "@/lib/utils";
import type { Tournament } from "@/types";

export const metadata: Metadata = {
  title: "Tournaments",
  description: "SmashPoint's tournament calendar — opens, corporate leagues, junior masters and the club rankings ladder.",
};

const statusTone: Record<Tournament["status"], "green" | "amber" | "neutral"> = {
  "Registration Open": "green",
  Upcoming: "amber",
  Completed: "neutral",
};

export default function TournamentsPage() {
  const active = tournaments.filter((t) => t.status !== "Completed");
  const past = tournaments.filter((t) => t.status === "Completed");

  return (
    <>
      <section className="hero-gradient relative overflow-hidden pb-14 pt-[136px]">
        <CourtLines className="absolute inset-0" />
        <div className="relative mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-8 px-4 sm:px-6">
          <Reveal>
            <Badge tone="red">Competition calendar</Badge>
            <h1 className="mt-4 font-display text-6xl leading-[0.9] text-cream sm:text-7xl">
              GLORY HAS A <span className="text-brand">FIXTURE LIST.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/65">
              Opens, corporate leagues, junior masters and midnight knockouts — {tournaments.length} events
              a year across our three arenas.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="hidden lg:block">
            <TrophyIcon size={120} className="text-cream/90" aria-hidden />
          </Reveal>
        </div>
      </section>

      {/* Active tournaments */}
      <section className="py-20" aria-label="Upcoming tournaments">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {active.map((t) => (
              <RevealItem key={t.id} className="h-full">
                <TiltCard className="h-full">
                  <Link
                    href={`/tournaments/${t.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-white/10 bg-coal p-7 transition-colors hover:border-brand/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <Badge tone={statusTone[t.status]}>{t.status}</Badge>
                      <span className="font-display text-2xl text-wood-light">{formatBDT(t.prizePool)}</span>
                    </div>
                    <h2 className="mt-4 font-display text-3xl leading-none text-cream group-hover:text-white">
                      {t.name.toUpperCase()}
                    </h2>
                    <p className="mt-3 space-y-1 text-sm text-cream/55">
                      <span className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-brand" aria-hidden /> {t.date}
                      </span>
                      <span className="mt-1 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-brand" aria-hidden /> {t.venue}
                      </span>
                      <span className="mt-1 flex items-center gap-2">
                        <Users className="h-4 w-4 text-brand" aria-hidden />
                        {t.status === "Upcoming" ? "Registration opens soon" : `${t.registered}/${t.maxPlayers} registered`}
                      </span>
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {t.categories.slice(0, 3).map((c) => (
                        <Badge key={c} tone="outline" className="text-[10px]">
                          {c}
                        </Badge>
                      ))}
                      {t.categories.length > 3 && (
                        <Badge tone="outline" className="text-[10px]">
                          +{t.categories.length - 3} more
                        </Badge>
                      )}
                    </div>
                    <p className="mt-auto flex items-center justify-between pt-6 text-sm">
                      <span className="text-cream/50">
                        Entry <span className="font-bold text-cream">{formatBDT(t.entryFee)}</span>
                      </span>
                      <span className="flex items-center gap-1 font-bold text-brand">
                        Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </p>
                  </Link>
                </TiltCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Rankings */}
      <section className="border-y border-white/8 bg-coal py-20" aria-label="Club rankings">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="The ladder"
            title={
              <>
                CLUB <span className="text-brand">RANKINGS.</span>
              </>
            }
            lead="Points earned across every SmashPoint event this season. Win matches, climb the board."
          />
          <Reveal>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[560px] text-sm">
                <caption className="sr-only">Season rankings</caption>
                <thead>
                  <tr className="bg-smoke text-left text-[11px] uppercase tracking-wider text-cream/50">
                    <th scope="col" className="px-5 py-3.5 font-bold">#</th>
                    <th scope="col" className="px-5 py-3.5 font-bold">Player</th>
                    <th scope="col" className="px-5 py-3.5 font-bold">Category</th>
                    <th scope="col" className="px-5 py-3.5 text-right font-bold">W–L</th>
                    <th scope="col" className="px-5 py-3.5 text-right font-bold">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {rankings.map((r) => (
                    <tr key={r.rank} className="border-t border-white/6 transition-colors hover:bg-white/[0.03]">
                      <td className="px-5 py-3">
                        <span
                          className={
                            r.rank <= 3
                              ? "flex h-7 w-7 items-center justify-center rounded-full bg-wood/20 font-display text-lg text-wood-light"
                              : "flex h-7 w-7 items-center justify-center font-display text-lg text-cream/40"
                          }
                        >
                          {r.rank}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className="flex items-center gap-3">
                          <GeoAvatar spec={r.avatar} className="h-9 w-9" showInitials={false} />
                          <span className="font-bold text-cream">{r.player}</span>
                        </span>
                      </td>
                      <td className="px-5 py-3 text-cream/55">{r.category}</td>
                      <td className="px-5 py-3 text-right font-semibold text-cream/70">
                        <span className="text-emerald-400">{r.wins}</span>–<span className="text-brand">{r.losses}</span>
                      </td>
                      <td className="px-5 py-3 text-right font-display text-xl text-cream">{r.points.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Past tournaments */}
      <section className="py-20" aria-label="Past tournaments">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="The archive"
            title={
              <>
                RECENT <span className="text-brand">RESULTS.</span>
              </>
            }
          />
          <RevealGroup className="grid gap-6 md:grid-cols-2">
            {past.map((t) => (
              <RevealItem key={t.id}>
                <Link
                  href={`/tournaments/${t.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-coal p-6 transition-colors hover:border-wood/40"
                >
                  <div>
                    <Badge tone="neutral">Completed</Badge>
                    <h3 className="mt-2 font-display text-2xl text-cream">{t.name}</h3>
                    <p className="mt-1 text-sm text-cream/50">
                      {t.date} · {t.venue}
                    </p>
                    {t.pastWinners?.[0] && (
                      <p className="mt-2 text-sm font-semibold text-wood-light">
                        🏆 {t.pastWinners[0].winner} — {t.pastWinners[0].category}
                      </p>
                    )}
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-cream/30 transition-all group-hover:translate-x-1 group-hover:text-brand" aria-hidden />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
