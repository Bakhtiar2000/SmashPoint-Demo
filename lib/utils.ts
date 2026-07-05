import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Fake async delay used to simulate network calls in this demo. */
export function simulateRequest(ms = 900): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`;
}

export function makeBookingRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "SP-";
  for (let i = 0; i < 6; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
}
