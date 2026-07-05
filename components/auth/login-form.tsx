"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Loader2, LogIn, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { simulateRequest } from "@/lib/utils";

type Mode = "login" | "forgot" | "forgot-sent";

export function LoginForm() {
  const router = useRouter();
  const toast = useToast();
  const [mode, setMode] = useState<Mode>("login");
  const [busy, setBusy] = useState(false);

  async function onLogin(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    await simulateRequest(1100);
    toast("success", "Welcome back!", "Taking you to your dashboard. (Demo login — no real auth.)");
    router.push("/dashboard");
  }

  async function onForgot(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    await simulateRequest(900);
    setBusy(false);
    setMode("forgot-sent");
  }

  return (
    <AnimatePresence mode="wait">
      {mode === "login" && (
        <motion.form
          key="login"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          onSubmit={onLogin}
          className="space-y-5"
          aria-label="Log in form"
        >
          <div>
            <Label htmlFor="li-email">Email or phone</Label>
            <Input id="li-email" type="text" required placeholder="you@example.com" autoComplete="username" />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <Label htmlFor="li-pass">Password</Label>
              <button
                type="button"
                onClick={() => setMode("forgot")}
                className="mb-1.5 text-xs font-semibold text-brand hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <Input id="li-pass" type="password" required placeholder="••••••••" autoComplete="current-password" />
          </div>
          <label className="flex items-center gap-2.5 text-sm text-cream/60">
            <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-white/20 bg-smoke accent-[#d6212a]" />
            Keep me signed in
          </label>
          <Button type="submit" disabled={busy} className="w-full">
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Signing in…
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" aria-hidden /> Log in
              </>
            )}
          </Button>
        </motion.form>
      )}

      {mode === "forgot" && (
        <motion.form
          key="forgot"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          onSubmit={onForgot}
          className="space-y-5"
          aria-label="Reset password form"
        >
          <button
            type="button"
            onClick={() => setMode("login")}
            className="flex items-center gap-1.5 text-xs font-semibold text-cream/50 hover:text-brand"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Back to login
          </button>
          <p className="text-sm leading-relaxed text-cream/60">
            Enter the email on your account and we&apos;ll send a reset link.
          </p>
          <div>
            <Label htmlFor="fp-email">Email</Label>
            <Input id="fp-email" type="email" required placeholder="you@example.com" />
          </div>
          <Button type="submit" disabled={busy} className="w-full">
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
              </>
            ) : (
              "Send reset link"
            )}
          </Button>
        </motion.form>
      )}

      {mode === "forgot-sent" && (
        <motion.div
          key="sent"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-8 text-center"
        >
          <MailCheck className="mx-auto h-10 w-10 text-emerald-400" aria-hidden />
          <h2 className="mt-4 font-display text-2xl text-cream">CHECK YOUR INBOX</h2>
          <p className="mt-2 text-sm text-cream/60">
            If that email exists, a reset link is on the way. (Demo — no email was sent.)
          </p>
          <Button variant="outline" size="sm" className="mt-5" onClick={() => setMode("login")}>
            Back to login
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
