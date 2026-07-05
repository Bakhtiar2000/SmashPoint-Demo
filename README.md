# SmashPoint — Table Tennis Academy & Indoor Zone (Demo)

A **front-end-only demo/showcase website** for a fictional premium table tennis academy and indoor
play zone in Dhaka. Built as a portfolio piece — **every name, number, booking, payment and
testimonial is mock data**. There is no backend, no database, no real authentication and no
payments. All "actions" (booking a table, logging in, submitting forms) are simulated client-side
with fake delays, local state and toast confirmations.

## Running it

```bash
npm install
npm run dev
```

Open http://localhost:3000. No environment variables or API keys are needed.

Other scripts: `npm run build` (production build), `npm run lint`.

## What's inside

| Route | What it shows |
| --- | --- |
| `/` | Animated hero, live stats counters, Academy vs Indoor Zone, mock real-time table grid, coach carousel, testimonials, SVG gallery |
| `/academy` | Batch cards with capacity meters, admission timeline, performance-tracking showcase (skill radar + rating trend) |
| `/coaches`, `/coaches/[slug]` | Filterable coach directory and full profiles with availability calendars |
| `/booking` | Four-step mock booking flow with a live-style availability grid, skeleton loading and animated confirmation |
| `/memberships` | Academy + Indoor Zone pricing with monthly/yearly toggle and comparison table |
| `/tournaments`, `/tournaments/[slug]` | Tournament calendar, club rankings ladder, knockout bracket visualization, past winners |
| `/branches` | Illustrated (non-API) city map with animated branch pins |
| `/about` | Story, values, tournament-grade equipment inventory showcase |
| `/login`, `/signup` | Fully designed auth UI incl. OTP verification step — cosmetic only |
| `/dashboard` | Mock member dashboard: classes, bookings, attendance, performance charts, payments, loyalty ring, notifications |
| `/contact` | Simulated contact form + FAQ accordion |

## Tech stack

- **Next.js 16** (App Router, React Server Components) + **TypeScript**
- **Tailwind CSS 4** (CSS-first `@theme` configuration)
- **Framer Motion** — scroll reveals, page-element transitions, counters, micro-interactions
- **Radix UI** primitives (accordion, tabs) restyled to the brand
- **Recharts** — skill radar and progress charts
- **lucide-react** — utility icons

## Design system

**Concept:** the energy of competitive table tennis — bold red and black, contrasted with white and
warm paddle-wood tones.

- **Colors** (CSS variables in `app/globals.css`, mapped to Tailwind via `@theme`):
  - Primary red `#D6212A` / deep red `#C8102E` — CTAs, accents, active states
  - Near-black `#0B0B0C` / `#111113` / `#161616` — backgrounds, nav, cards
  - White `#FFFFFF` / off-white cream `#F8F6F2` — text on dark
  - Wood `#A9702E` / `#C99B5F` / `#8B5A2B` — texture accents, pricing highlights, medals
- **Type:** Bebas Neue (display, via `next/font/google`) + Manrope (body)
- **Imagery:** 100% hand-crafted SVG — no stock photos or external images. Reusable illustration
  components live in `components/illustrations/` (player action scenes, geometric avatars, icon set,
  wood-grain/court/halftone patterns, animated hero scene, illustrated branch map).
- **Motion:** transparent→solid navbar, staggered scroll reveals, animated stat counters, pulsing
  live-status grid, tilt-on-hover cards, animated ball trails, OTP/booking success springs.

## Project layout

```
app/            routes (App Router)
components/
  illustrations/  hand-built SVG art (icons, scenes, avatars, patterns, logo)
  layout/         navbar, footer
  motion/         Reveal / Counter / TiltCard helpers
  ui/             buttons, badges, tabs, accordion, inputs, toast, skeleton
  <feature>/      page-specific sections (home, booking, academy, …)
data/           typed mock datasets (coaches, batches, tables, tournaments, …)
types/          shared TypeScript domain models
lib/            utilities (cn, fake-request simulator, formatters)
```
