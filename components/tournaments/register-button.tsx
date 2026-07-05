"use client";

import { useState } from "react";
import { Check, Loader2, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { simulateRequest } from "@/lib/utils";

export function RegisterButton({ tournamentName, disabled }: { tournamentName: string; disabled?: boolean }) {
  const toast = useToast();
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");

  async function register() {
    setState("busy");
    await simulateRequest(1000);
    setState("done");
    toast(
      "success",
      "Registration received!",
      `You're pencilled in for ${tournamentName}. Pay the entry fee at any branch desk within 72 hours to confirm. (Demo — no real registration.)`
    );
  }

  if (disabled) {
    return (
      <Button size="lg" disabled variant="outline">
        Registration closed
      </Button>
    );
  }

  return (
    <Button size="lg" onClick={register} disabled={state !== "idle"} className="min-w-[220px]">
      {state === "busy" && (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Registering…
        </>
      )}
      {state === "done" && (
        <>
          <Check className="h-4 w-4" aria-hidden /> Spot reserved
        </>
      )}
      {state === "idle" && (
        <>
          <Ticket className="h-4 w-4" aria-hidden /> Register now
        </>
      )}
    </Button>
  );
}
