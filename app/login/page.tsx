import type { Metadata } from "next";
import { AuthFooterLink, AuthShell, DemoNote } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to your SmashPoint member account. Demo UI — no real authentication.",
};

export default function LoginPage() {
  return (
    <AuthShell
      scene="backhand"
      quote="I book my table from the office, and it's ready when I arrive. The whole club runs like that."
    >
      <h1 className="font-display text-5xl leading-none text-cream">
        BACK AT THE <span className="text-brand">TABLE?</span>
      </h1>
      <p className="mb-8 mt-3 text-sm text-cream/55">Log in to manage bookings, classes and your progress.</p>
      <LoginForm />
      <DemoNote />
      <AuthFooterLink text="New to SmashPoint?" href="/signup" cta="Create an account" />
    </AuthShell>
  );
}
