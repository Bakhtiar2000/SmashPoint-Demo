import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Swords, Users } from "lucide-react";
import { getTournament, tournaments } from "@/data/tournaments";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { RegisterButton } from "@/components/tournaments/register-button";
import { MedalIcon, TrophyIcon } from "@/components/illustrations/icons";
import { CourtLines } from "@/components/illustrations/patterns";
import { cn, formatBDT } from "@/lib/utils";

export function generateStaticParams() {
  return tournaments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tournaments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = getTournament(slug);
  return { title: t ? t.name : "Tournament" };
}

export default async function TournamentDetailPage({ params }: PageProps<"/tournaments/[slug]">) {
  const { slug } = await params;
  const t = getTournament(slug);
  if (!t) notFound();

  const registrable = t.status === "Registration Open";
  const fillPct = Math.round((t.registered / t.maxPlayers) * 100);

  return (
    <>
      <section className="hero-gradient relative overflow-hidden pb-14 pt-[120px]">
        <CourtLines className="absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <Link
              href="/tournaments"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-cream/55 transition-colors hover:text-brand"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden /> All tournaments
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={registrable ? "green" : t.status === "Completed" ? "neutral" : "amber"}>{t.status}</Badge>
              <Badge tone="wood">{formatBDT(t.prizePool)} prize pool</Badge>
            </div>
            <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.92] text-cream sm:text-7xl">
              {t.name.toUpperCase()}
            </h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-cream/65">
              <span className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-brand" aria-hidden /> {t.date}
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand" aria-hidden /> {t.venue}
              </span>
              <span className="flex items-center gap-2">
                <Swords className="h-4 w-4 text-brand" aria-hidden /> Entry {formatBDT(t.entryFee)}
              </span>
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-cream/70">{t.description}</p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <RegisterButton tournamentName={t.name} disabled={!registrable} />
              {t.status !== "Completed" && (
                <div className="min-w-[220px]">
                  <p className="flex justify-between text-xs font-semibold text-cream/50">
                    <span>
                      <Users className="mr-1 inline h-3.5 w-3.5" aria-hidden />
                      {t.registered}/{t.maxPlayers} registered
                    </span>
                    <span className={fillPct > 80 ? "text-brand" : "text-emerald-400"}>{fillPct}% full</span>
                  </p>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-linear-to-r from-brand-deep to-brand" style={{ width: `${fillPct}%` }} />
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Categories + format + schedule */}
      <section className="border-y border-white/8 bg-coal py-20" aria-label="Categories and schedule">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl text-cream">CATEGORIES & FORMAT</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {t.categories.map((c) => (
                <span key={c} className="rounded-full border border-brand/35 bg-brand/10 px-4 py-2 text-sm font-bold text-[#ff9498]">
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-6 rounded-2xl border border-white/10 bg-ink p-5 text-sm leading-relaxed text-cream/70">
              <span className="mb-1 block text-xs font-extrabold uppercase tracking-widest text-wood-light">
                Format
              </span>
              {t.format}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl text-cream">SCHEDULE</h2>
            <ol className="relative mt-6 space-y-0 border-l border-white/12 pl-6">
              {t.schedule.map((s) => (
                <li key={`${s.time}-${s.event}`} className="relative pb-6 last:pb-0">
                  <span className="absolute -left-[1.85rem] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-brand bg-ink" aria-hidden>
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  </span>
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cream/45">
                    <Clock3 className="h-3.5 w-3.5 text-brand" aria-hidden /> {s.time}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-cream/85">{s.event}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Bracket */}
      {t.bracket && (
        <section className="py-20" aria-label="Tournament bracket">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <h2 className="font-display text-4xl text-cream">
                THE <span className="text-brand">DRAW.</span>
              </h2>
              <p className="mt-2 text-sm text-cream/50">
                {t.status === "Completed" ? "Final results from the knockout stage." : "Sample draw from last year's edition."}
              </p>
            </Reveal>
            <div className="scroll-thin mt-8 overflow-x-auto pb-4">
              <div className="flex min-w-[720px] items-stretch gap-8">
                {t.bracket.map((round) => (
                  <div key={round.round} className="flex flex-1 flex-col">
                    <h3 className="mb-4 text-center text-xs font-extrabold uppercase tracking-widest text-wood-light">
                      {round.round}
                    </h3>
                    <div className="flex flex-1 flex-col justify-around gap-4">
                      {round.matches.map((m, i) => (
                        <Reveal key={i} delay={i * 0.05}>
                          <div className="overflow-hidden rounded-xl border border-white/10 bg-coal">
                            {[
                              { name: m.p1, win: m.winner === 1 },
                              { name: m.p2, win: m.winner === 2 },
                            ].map((p) => (
                              <div
                                key={p.name}
                                className={cn(
                                  "flex items-center justify-between px-4 py-2.5 text-sm",
                                  p.win ? "bg-brand/12 font-bold text-cream" : "text-cream/55"
                                )}
                              >
                                <span className="flex items-center gap-2">
                                  {p.win && <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />}
                                  {p.name}
                                </span>
                                {p.win && <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand">W</span>}
                              </div>
                            ))}
                            {m.score && (
                              <p className="border-t border-white/8 bg-black/25 px-4 py-1.5 text-center text-[11px] font-bold tracking-widest text-cream/45">
                                {m.score}
                              </p>
                            )}
                          </div>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Past winners */}
      {t.pastWinners && t.pastWinners.length > 0 && (
        <section className="border-t border-white/8 bg-coal py-20" aria-label="Past winners">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Reveal className="flex items-center gap-4">
              <TrophyIcon size={44} aria-hidden />
              <h2 className="font-display text-4xl text-cream">HALL OF CHAMPIONS</h2>
            </Reveal>
            <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-2">
              {t.pastWinners.map((w) => (
                <RevealItem key={`${w.year}-${w.category}`}>
                  <div className="flex items-center gap-4 rounded-2xl border border-wood/25 bg-wood/8 p-5">
                    <MedalIcon size={38} className="shrink-0" aria-hidden />
                    <div>
                      <p className="font-display text-2xl text-cream">{w.winner}</p>
                      <p className="text-xs font-semibold uppercase tracking-wider text-wood-light">
                        {w.category} · {w.year}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}
    </>
  );
}
