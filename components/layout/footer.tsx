import Link from "next/link";
import { Phone } from "lucide-react";
import type { SVGProps } from "react";

function FacebookGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.5v3h2.3v7h2.7Z" />
    </svg>
  );
}

function InstagramGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden {...props}>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.8" cy="7.2" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden {...props}>
      <path d="M21.4 7.2a2.5 2.5 0 0 0-1.7-1.8C18.2 5 12 5 12 5s-6.2 0-7.7.4a2.5 2.5 0 0 0-1.7 1.8A26 26 0 0 0 2.2 12c0 1.6.1 3.2.4 4.8a2.5 2.5 0 0 0 1.7 1.8c1.5.4 7.7.4 7.7.4s6.2 0 7.7-.4a2.5 2.5 0 0 0 1.7-1.8c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
    </svg>
  );
}
import { Logo } from "@/components/illustrations/logo";
import { WoodGrain } from "@/components/illustrations/patterns";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { branches } from "@/data/branches";

const exploreLinks = [
  { href: "/academy", label: "Academy Programs" },
  { href: "/booking", label: "Book a Table" },
  { href: "/memberships", label: "Memberships" },
  { href: "/tournaments", label: "Tournaments" },
  { href: "/coaches", label: "Our Coaches" },
];

const clubLinks = [
  { href: "/about", label: "About & Facility" },
  { href: "/branches", label: "Branches" },
  { href: "/contact", label: "Contact & FAQ" },
  { href: "/dashboard", label: "Member Dashboard" },
  { href: "/signup", label: "Join SmashPoint" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-[#0d0c0a]">
      {/* wood texture accent strip */}
      <div className="relative h-2.5 w-full overflow-hidden">
        <WoodGrain className="absolute inset-0 h-full w-full" opacity={0.9} />
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <WoodGrain className="h-full w-full" opacity={1} />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/55">
              Dhaka&apos;s premium table tennis academy and indoor play zone. Train with champions, book a
              table in seconds, compete all year.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { icon: FacebookGlyph, label: "Facebook" },
                { icon: InstagramGlyph, label: "Instagram" },
                { icon: YoutubeGlyph, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={`${label} (demo link)`}
                  className="rounded-full border border-white/12 p-2.5 text-cream/60 transition-colors hover:border-brand hover:text-brand"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Explore">
            <h3 className="font-display text-lg tracking-wider text-wood-light">EXPLORE</h3>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-cream/60 transition-colors hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Club">
            <h3 className="font-display text-lg tracking-wider text-wood-light">THE CLUB</h3>
            <ul className="mt-4 space-y-2.5">
              {clubLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-cream/60 transition-colors hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-lg tracking-wider text-wood-light">STAY IN THE RALLY</h3>
            <p className="mt-4 text-sm text-cream/55">
              Tournament announcements, open-play nights and member offers. Once a month, no spam.
            </p>
            <div className="mt-4">
              <NewsletterForm />
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-cream/55">
              <Phone className="h-4 w-4 text-brand" aria-hidden />
              {branches[0].phone}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-cream/40 sm:flex-row">
          <p>© 2026 SmashPoint. Demo project — all data is fictional.</p>
          <p>
            Gulshan · Dhanmondi · Uttara — {branches.reduce((n, b) => n + b.tableCount, 0)} tables citywide
          </p>
        </div>
      </div>
    </footer>
  );
}
