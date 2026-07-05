import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking/booking-flow";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CourtLines } from "@/components/illustrations/patterns";
import { bookingRules } from "@/data/tables";

export const metadata: Metadata = {
  title: "Book a Table",
  description: "Live table availability across three Dhaka branches. Pick a branch, time and table — playing in under a minute.",
};

export default function BookingPage() {
  return (
    <>
      <section className="hero-gradient relative overflow-hidden pb-10 pt-[136px]">
        <CourtLines className="absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
          <Reveal>
            <Badge tone="red">Indoor Zone</Badge>
            <h1 className="mt-4 font-display text-6xl leading-[0.9] text-cream sm:text-7xl">
              GRAB A <span className="text-brand">TABLE.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-cream/60">
              Four quick steps. Live availability. Pay when you arrive.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24" aria-label="Booking flow">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal delay={0.1}>
            <BookingFlow />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/8 bg-coal py-20" aria-label="Booking rules">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Good to know"
            title={
              <>
                HOUSE <span className="text-brand">RULES.</span>
              </>
            }
          />
          <Reveal>
            <Accordion type="single" collapsible className="space-y-3">
              {bookingRules.map((rule, i) => (
                <AccordionItem key={rule.title} value={`rule-${i}`}>
                  <AccordionTrigger>{rule.title}</AccordionTrigger>
                  <AccordionContent>{rule.detail}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
    </>
  );
}
