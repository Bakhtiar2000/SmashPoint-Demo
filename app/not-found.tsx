import { ButtonLink } from "@/components/ui/button";
import { BallIcon } from "@/components/illustrations/icons";
import { CourtLines } from "@/components/illustrations/patterns";

export default function NotFound() {
  return (
    <div className="hero-gradient relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-[72px]">
      <CourtLines className="absolute inset-0" />
      <div className="relative text-center">
        <div className="animate-ball-bounce mx-auto w-fit">
          <BallIcon size={72} className="text-cream" aria-hidden />
        </div>
        <h1 className="mt-6 font-display text-7xl leading-none text-cream sm:text-8xl">
          NET <span className="text-brand">BALL.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-cream/60">
          404 — this page bounced out of bounds. Let&apos;s get you back to the table.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/">Back home</ButtonLink>
          <ButtonLink href="/booking" variant="outline">
            Book a table
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
