import type { RankingEntry, Tournament } from "@/types";

export const tournaments: Tournament[] = [
  {
    id: "tn-open-2026",
    slug: "smashpoint-open-2026",
    name: "SmashPoint Open 2026",
    status: "Registration Open",
    date: "August 14–16, 2026",
    venue: "SmashPoint Gulshan — Main Arena",
    branchId: "br-gulshan",
    entryFee: 1500,
    prizePool: 250000,
    categories: ["Men's Singles", "Women's Singles", "U-17 Singles", "Doubles Open", "Veterans 40+"],
    description:
      "Our flagship annual open. Three days, five categories, and the biggest amateur prize pool in Dhaka table tennis. Group stage on day one, knockouts through the weekend, finals under the arena lights on Saturday night.",
    format: "Group stage + single-elimination knockout. Best of 5 (finals best of 7).",
    registered: 118,
    maxPlayers: 160,
    schedule: [
      { time: "Aug 14, 9:00 AM", event: "Group stage — all categories" },
      { time: "Aug 14, 7:00 PM", event: "Round of 32 draw ceremony" },
      { time: "Aug 15, 10:00 AM", event: "Knockout rounds" },
      { time: "Aug 16, 3:00 PM", event: "Semi-finals" },
      { time: "Aug 16, 7:00 PM", event: "Finals + prize giving" },
    ],
    pastWinners: [
      { year: "2025", category: "Men's Singles", winner: "Arif Chowdhury" },
      { year: "2025", category: "Women's Singles", winner: "Farhana Akter" },
      { year: "2024", category: "Men's Singles", winner: "Rakib Hossain" },
      { year: "2024", category: "Women's Singles", winner: "Nadia Rahman" },
    ],
    bracket: [
      {
        round: "Quarter-finals",
        matches: [
          { p1: "A. Chowdhury", p2: "S. Karim", score: "3–1", winner: 1 },
          { p1: "R. Hossain", p2: "M. Uddin", score: "3–2", winner: 1 },
          { p1: "T. Alam", p2: "J. Ferdous", score: "1–3", winner: 2 },
          { p1: "K. Mahmud", p2: "S. Reza", score: "3–0", winner: 1 },
        ],
      },
      {
        round: "Semi-finals",
        matches: [
          { p1: "A. Chowdhury", p2: "R. Hossain", score: "4–2", winner: 1 },
          { p1: "J. Ferdous", p2: "K. Mahmud", score: "4–3", winner: 1 },
        ],
      },
      {
        round: "Final",
        matches: [{ p1: "A. Chowdhury", p2: "J. Ferdous", score: "4–1", winner: 1 }],
      },
    ],
  },
  {
    id: "tn-corp-2026",
    slug: "corporate-league-season-5",
    name: "Corporate League — Season 5",
    status: "Registration Open",
    date: "September 5 – October 24, 2026",
    venue: "SmashPoint Dhanmondi",
    branchId: "br-dhanmondi",
    entryFee: 8000,
    prizePool: 150000,
    categories: ["Team of 4 (office teams)"],
    description:
      "Eight Friday evenings of team table tennis for Dhaka's offices. Four-player teams, round-robin league into playoffs, live scoreboard, and the famous end-of-season awards night.",
    format: "Round-robin league (8 weeks) + top-4 playoffs. Each tie: 4 singles + 1 doubles.",
    registered: 14,
    maxPlayers: 20,
    schedule: [
      { time: "Sep 5, 7:00 PM", event: "Season opener — weeks run every Friday" },
      { time: "Oct 17, 7:00 PM", event: "Semi-final Friday" },
      { time: "Oct 24, 7:00 PM", event: "Grand final + awards night" },
    ],
    pastWinners: [
      { year: "Season 4", category: "Champions", winner: "BrainStation 23" },
      { year: "Season 3", category: "Champions", winner: "bKash Blasters" },
    ],
  },
  {
    id: "tn-junior-2026",
    slug: "junior-masters-2026",
    name: "Junior Masters 2026",
    status: "Upcoming",
    date: "October 9–10, 2026",
    venue: "SmashPoint Uttara",
    branchId: "br-uttara",
    entryFee: 800,
    prizePool: 60000,
    categories: ["U-10", "U-13", "U-17"],
    description:
      "The junior calendar's highlight. Two days of age-group competition with medals for every semi-finalist, technique awards from the coaching panel, and a parents' gallery overlooking every table.",
    format: "Age-group round-robin pools + knockout. Best of 5.",
    registered: 0,
    maxPlayers: 96,
    schedule: [
      { time: "Oct 9, 9:00 AM", event: "U-10 and U-13 pools" },
      { time: "Oct 10, 9:00 AM", event: "U-17 pools + all knockouts" },
      { time: "Oct 10, 5:00 PM", event: "Medal ceremony" },
    ],
    pastWinners: [
      { year: "2025", category: "U-17", winner: "Sadman Sakib" },
      { year: "2025", category: "U-13", winner: "Raisa Islam" },
    ],
  },
  {
    id: "tn-ramadan-2026",
    slug: "midnight-cup-2026",
    name: "Midnight Cup 2026",
    status: "Completed",
    date: "March 21, 2026",
    venue: "SmashPoint Gulshan",
    branchId: "br-gulshan",
    entryFee: 1000,
    prizePool: 80000,
    categories: ["Open Singles"],
    description:
      "The after-iftar knockout that runs till sehri. 64 players, single elimination, one night, one champion. This year's edition sold out in 48 hours.",
    format: "Straight knockout, best of 3 until quarter-finals, then best of 5.",
    registered: 64,
    maxPlayers: 64,
    schedule: [
      { time: "9:30 PM", event: "Round of 64" },
      { time: "1:00 AM", event: "Quarter-finals" },
      { time: "3:30 AM", event: "Final" },
    ],
    pastWinners: [{ year: "2026", category: "Open Singles", winner: "Rakib Hossain" }],
    bracket: [
      {
        round: "Semi-finals",
        matches: [
          { p1: "R. Hossain", p2: "A. Chowdhury", score: "3–2", winner: 1 },
          { p1: "F. Akter", p2: "S. Karim", score: "1–3", winner: 2 },
        ],
      },
      {
        round: "Final",
        matches: [{ p1: "R. Hossain", p2: "S. Karim", score: "3–0", winner: 1 }],
      },
    ],
  },
  {
    id: "tn-womens-2026",
    slug: "womens-championship-2026",
    name: "Women's Championship 2026",
    status: "Upcoming",
    date: "November 21–22, 2026",
    venue: "SmashPoint Dhanmondi",
    branchId: "br-dhanmondi",
    entryFee: 1000,
    prizePool: 100000,
    categories: ["Women's Singles", "Women's Doubles", "Girls U-17"],
    description:
      "Bangladesh's largest women-only amateur table tennis event, now in its third year. Coaching clinics run alongside the draw so first-time competitors get match support between rounds.",
    format: "Pools + knockout across all three categories. Best of 5.",
    registered: 0,
    maxPlayers: 72,
    schedule: [
      { time: "Nov 21, 9:00 AM", event: "Singles pools + doubles round 1" },
      { time: "Nov 22, 10:00 AM", event: "Knockouts all categories" },
      { time: "Nov 22, 6:00 PM", event: "Finals + closing ceremony" },
    ],
    pastWinners: [
      { year: "2025", category: "Women's Singles", winner: "Farhana Akter" },
      { year: "2024", category: "Women's Singles", winner: "Sumaiya Khatun" },
    ],
  },
  {
    id: "tn-club-2025",
    slug: "winter-club-championship-2025",
    name: "Winter Club Championship 2025",
    status: "Completed",
    date: "December 19–20, 2025",
    venue: "SmashPoint Uttara",
    branchId: "br-uttara",
    entryFee: 1200,
    prizePool: 120000,
    categories: ["Men's Singles", "Women's Singles", "Doubles Open"],
    description:
      "The season-closing members' championship. Every SmashPoint member is seeded by internal ranking points earned across the year.",
    format: "Seeded knockout. Best of 5 throughout.",
    registered: 96,
    maxPlayers: 96,
    schedule: [
      { time: "Dec 19, 9:00 AM", event: "Early rounds" },
      { time: "Dec 20, 4:00 PM", event: "Finals" },
    ],
    pastWinners: [
      { year: "2025", category: "Men's Singles", winner: "Arif Chowdhury" },
      { year: "2025", category: "Women's Singles", winner: "Jannatul Ferdous" },
      { year: "2025", category: "Doubles Open", winner: "Chowdhury / Karim" },
    ],
  },
];

export function getTournament(slug: string): Tournament | undefined {
  return tournaments.find((t) => t.slug === slug);
}

export const rankings: RankingEntry[] = [
  { rank: 1, player: "Arif Chowdhury", points: 2840, wins: 46, losses: 7, category: "Men's Open", avatar: { initials: "AC", tone: "red", pose: 1 } },
  { rank: 2, player: "Rakib Hossain", points: 2710, wins: 41, losses: 9, category: "Men's Open", avatar: { initials: "RH", tone: "dark", pose: 2 } },
  { rank: 3, player: "Farhana Akter", points: 2650, wins: 39, losses: 8, category: "Women's Open", avatar: { initials: "FA", tone: "wood", pose: 3 } },
  { rank: 4, player: "Jannatul Ferdous", points: 2480, wins: 35, losses: 11, category: "Women's Open", avatar: { initials: "JF", tone: "cream", pose: 4 } },
  { rank: 5, player: "Sabbir Karim", points: 2390, wins: 33, losses: 12, category: "Men's Open", avatar: { initials: "SK", tone: "red", pose: 3 } },
  { rank: 6, player: "Kamrul Mahmud", points: 2210, wins: 30, losses: 14, category: "Men's Open", avatar: { initials: "KM", tone: "dark", pose: 1 } },
  { rank: 7, player: "Sadman Sakib", points: 2080, wins: 28, losses: 10, category: "U-17", avatar: { initials: "SS", tone: "wood", pose: 2 } },
  { rank: 8, player: "Raisa Islam", points: 1950, wins: 26, losses: 9, category: "U-13", avatar: { initials: "RI", tone: "cream", pose: 4 } },
];
