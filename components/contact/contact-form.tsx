"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { simulateRequest } from "@/lib/utils";

export function ContactForm() {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    await simulateRequest(1100);
    setBusy(false);
    setSent(true);
    toast("success", "Message sent!", "Demo mode — nothing was actually delivered.");
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-10 text-center"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 ring-2 ring-emerald-400"
        >
          <Check className="h-8 w-8 text-emerald-400" aria-hidden />
        </motion.span>
        <h3 className="mt-5 font-display text-3xl text-cream">MESSAGE RECEIVED</h3>
        <p className="mt-2 max-w-sm text-sm text-cream/60">
          We usually reply within one working day. (This is a demo — no message was really sent.)
        </p>
        <Button variant="outline" size="sm" className="mt-6" onClick={() => setSent(false)}>
          Send another
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="ct-name">Name</Label>
          <Input id="ct-name" name="name" required placeholder="Your full name" />
        </div>
        <div>
          <Label htmlFor="ct-phone">Phone</Label>
          <Input id="ct-phone" name="phone" type="tel" placeholder="+880 1XXX-XXXXXX" />
        </div>
      </div>
      <div>
        <Label htmlFor="ct-email">Email</Label>
        <Input id="ct-email" name="email" type="email" required placeholder="you@example.com" />
      </div>
      <div>
        <Label htmlFor="ct-topic">Topic</Label>
        <select
          id="ct-topic"
          name="topic"
          className="w-full rounded-xl border border-white/12 bg-smoke px-4 py-3 text-sm text-cream focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
          defaultValue="academy"
        >
          <option value="academy">Academy admission</option>
          <option value="booking">Table booking</option>
          <option value="membership">Memberships</option>
          <option value="tournament">Tournaments & events</option>
          <option value="corporate">Corporate league</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div>
        <Label htmlFor="ct-message">Message</Label>
        <Textarea id="ct-message" name="message" rows={5} required placeholder="Tell us what you need…" />
      </div>
      <Button type="submit" disabled={busy} className="w-full sm:w-auto">
        {busy ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden /> Send message
          </>
        )}
      </Button>
    </form>
  );
}
