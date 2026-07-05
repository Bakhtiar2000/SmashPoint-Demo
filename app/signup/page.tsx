import type { Metadata } from "next";
import { AuthFooterLink, AuthShell, DemoNote } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Join",
  description: "Create your SmashPoint account — academy training, table booking and memberships. Demo UI, no real account created.",
};

export default function SignupPage() {
  return (
    <AuthShell
      scene="celebration"
      quote="Eight months ago my son had never held a racket. Last week he stood on a podium."
    >
      <h1 className="font-display text-5xl leading-none text-cream">
        JOIN THE <span className="text-brand">CLUB.</span>
      </h1>
      <p className="mb-8 mt-3 text-sm text-cream/55">
        One account for classes, bookings, tournaments and loyalty points.
      </p>
      <SignupForm />
      <DemoNote />
      <AuthFooterLink text="Already a member?" href="/login" cta="Log in" />
    </AuthShell>
  );
}
