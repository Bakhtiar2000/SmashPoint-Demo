"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, ShieldCheck, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { simulateRequest } from "@/lib/utils";

type Step = "details" | "otp" | "done";

export function SignupForm() {
  const router = useRouter();
  const toast = useToast();
  const [step, setStep] = useState<Step>("details");
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  async function onDetails(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    await simulateRequest(1000);
    setBusy(false);
    setStep("otp");
    toast("info", "Verification code sent", `We emailed a 6-digit code to ${email || "your inbox"}. (Demo — any code works.)`);
  }

  function onOtpChange(i: number, v: string) {
    const digit = v.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[i] = digit;
    setOtp(next);
    if (digit && i < 5) otpRefs.current[i + 1]?.focus();
  }

  function onOtpKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus();
  }

  async function onVerify(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    await simulateRequest(1100);
    setBusy(false);
    setStep("done");
    setTimeout(() => router.push("/dashboard"), 1600);
  }

  return (
    <AnimatePresence mode="wait">
      {step === "details" && (
        <motion.form
          key="details"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          onSubmit={onDetails}
          className="space-y-4"
          aria-label="Sign up form"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="su-name">Full name</Label>
              <Input id="su-name" required placeholder="Your name" autoComplete="name" />
            </div>
            <div>
              <Label htmlFor="su-phone">Phone</Label>
              <Input id="su-phone" type="tel" required placeholder="+880 1XXX-XXXXXX" autoComplete="tel" />
            </div>
          </div>
          <div>
            <Label htmlFor="su-email">Email</Label>
            <Input
              id="su-email"
              type="email"
              required
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="su-pass">Password</Label>
            <Input id="su-pass" type="password" required minLength={8} placeholder="Min. 8 characters" autoComplete="new-password" />
          </div>
          <div>
            <Label htmlFor="su-interest">I&apos;m interested in</Label>
            <select
              id="su-interest"
              className="w-full rounded-xl border border-white/12 bg-smoke px-4 py-3 text-sm text-cream focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              defaultValue="academy"
            >
              <option value="academy">Academy training</option>
              <option value="zone">Indoor Zone play</option>
              <option value="both">Both</option>
            </select>
          </div>
          <Button type="submit" disabled={busy} className="w-full">
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Creating account…
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" aria-hidden /> Create account
              </>
            )}
          </Button>
          <p className="text-center text-[11px] leading-relaxed text-cream/40">
            By joining you agree to the house rules and cancellation policy.
          </p>
        </motion.form>
      )}

      {step === "otp" && (
        <motion.form
          key="otp"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          onSubmit={onVerify}
          aria-label="Email verification form"
        >
          <ShieldCheck className="h-9 w-9 text-brand" aria-hidden />
          <h2 className="mt-4 font-display text-3xl text-cream">VERIFY YOUR EMAIL</h2>
          <p className="mt-2 text-sm text-cream/55">
            Enter the 6-digit code we sent to <span className="font-semibold text-cream">{email || "your email"}</span>.
          </p>
          <div className="mt-6 flex justify-between gap-2" role="group" aria-label="6 digit verification code">
            {otp.map((d, i) => (
              <input
                key={i}
                ref={(el) => {
                  otpRefs.current[i] = el;
                }}
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={(e) => onOtpChange(i, e.target.value)}
                onKeyDown={(e) => onOtpKeyDown(i, e)}
                aria-label={`Digit ${i + 1}`}
                className="h-14 w-12 rounded-xl border border-white/15 bg-smoke text-center font-display text-2xl text-cream focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            ))}
          </div>
          <Button type="submit" disabled={busy || otp.some((d) => !d)} className="mt-6 w-full">
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Verifying…
              </>
            ) : (
              "Verify & continue"
            )}
          </Button>
          <p className="mt-4 text-center text-xs text-cream/40">
            Didn&apos;t get it?{" "}
            <button type="button" className="font-bold text-brand hover:underline" onClick={() => toast("info", "Code re-sent", "Demo mode — any 6 digits work.")}>
              Resend code
            </button>
          </p>
        </motion.form>
      )}

      {step === "done" && (
        <motion.div
          key="done"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-10 text-center"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 ring-2 ring-emerald-400"
          >
            <Check className="h-8 w-8 text-emerald-400" aria-hidden />
          </motion.span>
          <h2 className="mt-5 font-display text-3xl text-cream">WELCOME TO THE CLUB!</h2>
          <p className="mt-2 text-sm text-cream/60">Account verified. Taking you to your dashboard…</p>
          <Loader2 className="mx-auto mt-4 h-5 w-5 animate-spin text-cream/40" aria-hidden />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
