import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, CalendarDays, MapPin, Star, Swords, Users } from "lucide-react";
import { coaches, getCoach } from "@/data/coaches";
import { batches } from "@/data/batches";
import { getBranch } from "@/data/branches";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { GeoAvatar } from "@/components/illustrations/avatar";
import { MedalIcon, TrophyIcon } from "@/components/illustrations/icons";
import { CourtLines } from "@/components/illustrations/patterns";
import { formatBDT } from "@/lib/utils";

export function generateStaticParams() {
  return coaches.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/coaches/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const coach = getCoach(slug);
  return { title: coach ? `${coach.name} — Coach` : "Coach" };
}

const weekDays = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

export default async function CoachDetailPage({ params }: PageProps<"/coaches/[slug]">) {
  const { slug } = await params;
  const coach = getCoach(slug);
  if (!coach) notFound();

  const branch = getBranch(coach.branchId);
  const coachBatches = batches.filter((b) => b.coachId === coach.id);

  return (
    <>
      <section className="hero-gradient relative overflow-hidden pb-16 pt-[120px]">
        <CourtLines className="absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <Link
              href="/coaches"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-cream/55 transition-colors hover:text-brand"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden /> All coaches
            </Link>
          </Reveal>
          <div className="grid items-start gap-10 lg:grid-cols-[320px_1fr]">
            <Reveal>
              <GeoAvatar spec={coach.avatar} className="w-full max-w-[320px] rounded-3xl" showInitials={false} />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="red">{coach.playStyle}</Badge>
                <Badge tone="wood">{branch.area} branch</Badge>
                <Badge tone="neutral">
                  <Star className="h-3 w-3 fill-wood-light text-wood-light" aria-hidden />
                  {coach.rating} rating
                </Badge>
              </div>
              <h1 className="mt-4 font-display text-6xl leading-[0.9] text-cream sm:text-7xl">
                {coach.name.toUpperCase()}
              </h1>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-wood-light">{coach.title}</p>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/70">{coach.bio}</p>

              <dl className="mt-8 grid max-w-xl grid-cols-3 gap-4">
                {[
                  { label: "Experience", value: `${coach.experienceYears} yrs` },
                  { label: "Students coached", value: `${coach.studentsCoached}+` },
                  { label: "Active batches", value: `${coachBatches.length}` },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl border border-white/10 bg-black/25 p-4 text-center">
                    <dt className="order-2 mt-1 block text-[11px] font-semibold uppercase tracking-wider text-cream/45">
                      {s.label}
                    </dt>
                    <dd className="font-display text-3xl text-brand">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-white/8 bg-coal py-20" aria-label="Credentials and achievements">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <h2 className="flex items-center gap-3 font-display text-4xl text-cream">
              <TrophyIcon size={36} aria-hidden /> ACHIEVEMENTS
            </h2>
            <ul className="mt-6 space-y-4">
              {coach.achievements.map((a) => (
                <li key={a} className="flex items-start gap-3 rounded-xl border border-white/8 bg-ink p-4">
                  <MedalIcon size={26} className="mt-0.5 shrink-0" aria-hidden />
                  <span className="text-sm leading-relaxed text-cream/75">{a}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-2 text-sm text-cream/55">
              <Swords className="h-4 w-4 text-brand" aria-hidden />
              Playing level: <span className="font-semibold text-cream/80">{coach.playingLevel}</span>
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="flex items-center gap-3 font-display text-4xl text-cream">
              <Award className="h-9 w-9 text-wood-light" aria-hidden /> CERTIFICATIONS
            </h2>
            <ul className="mt-6 space-y-3">
              {coach.certifications.map((c) => (
                <li key={c} className="flex items-center gap-3 rounded-xl border border-wood/25 bg-wood/8 px-4 py-3 text-sm font-semibold text-cream/85">
                  <span className="h-2 w-2 rounded-full bg-wood-light" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>

            <h3 className="mt-10 flex items-center gap-2 font-display text-2xl text-cream">
              <CalendarDays className="h-6 w-6 text-brand" aria-hidden /> WEEKLY AVAILABILITY
            </h3>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-ink text-left text-[11px] uppercase tracking-wider text-cream/45">
                    <th scope="col" className="px-4 py-2.5 font-bold">Day</th>
                    <th scope="col" className="px-4 py-2.5 font-bold">One-on-one slots</th>
                  </tr>
                </thead>
                <tbody>
                  {weekDays.map((day) => {
                    const av = coach.availability.find((a) => a.day === day);
                    return (
                      <tr key={day} className="border-t border-white/6">
                        <th scope="row" className="px-4 py-2.5 text-left font-bold text-cream/75">{day}</th>
                        <td className="px-4 py-2.5">
                          {av ? (
                            <span className="flex flex-wrap gap-1.5">
                              {av.slots.map((s) => (
                                <span key={s} className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                                  {s}
                                </span>
                              ))}
                            </span>
                          ) : (
                            <span className="text-cream/30">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20" aria-label="Batches led by this coach">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="flex items-center gap-3 font-display text-4xl text-cream">
              <Users className="h-9 w-9 text-brand" aria-hidden /> TRAINS THESE BATCHES
            </h2>
          </Reveal>
          <RevealGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coachBatches.map((batch) => (
              <RevealItem key={batch.id}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-coal p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl text-cream">{batch.name}</h3>
                    <Badge tone="neutral">{batch.level}</Badge>
                  </div>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-cream/45">
                    {batch.schedule} · {batch.time}
                  </p>
                  <p className="mt-3 flex-1 text-sm text-cream/60">{batch.description}</p>
                  <p className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-sm">
                    <span className="flex items-center gap-1.5 text-cream/50">
                      <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden />
                      {getBranch(batch.branchId).area}
                    </span>
                    <span className="font-display text-xl text-wood-light">{formatBDT(batch.monthlyFee)}/mo</span>
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-12 text-center">
            <ButtonLink href="/signup" size="lg">
              Train with {coach.name.split(" ")[0]}
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
