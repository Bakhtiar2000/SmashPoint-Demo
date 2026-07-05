import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CourtLines } from "@/components/illustrations/patterns";
import { branches } from "@/data/branches";
import { faqs } from "@/data/misc";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with SmashPoint — branch phone numbers, addresses, opening hours and frequently asked questions.",
};

export default function ContactPage() {
  return (
    <>
      <section className="hero-gradient relative overflow-hidden pb-12 pt-[136px]">
        <CourtLines className="absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
          <Reveal>
            <Badge tone="red">Contact</Badge>
            <h1 className="mt-4 font-display text-6xl leading-[0.9] text-cream sm:text-7xl">
              SAY <span className="text-brand">HELLO.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-cream/60">
              Questions about batches, bookings or bringing forty colleagues for a corporate night — we
              answer fast.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16" aria-label="Contact form and details">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <div className="glass-dark rounded-3xl p-7 sm:p-9">
              <h2 className="font-display text-3xl text-cream">DROP US A LINE</h2>
              <p className="mb-6 mt-1 text-sm text-cream/50">We reply within one working day.</p>
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="space-y-4">
              <p className="flex items-center gap-3 rounded-2xl border border-white/10 bg-coal px-5 py-4 text-sm text-cream/75">
                <Mail className="h-5 w-5 shrink-0 text-brand" aria-hidden />
                hello@smashpoint.example
              </p>
              {branches.map((b) => (
                <address key={b.id} className="rounded-2xl border border-white/10 bg-coal p-5 not-italic">
                  <h3 className="font-display text-2xl text-cream">{b.name}</h3>
                  <p className="mt-2 flex items-start gap-2 text-sm text-cream/60">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                    {b.address}
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-cream/60">
                    <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden />
                    {b.phone}
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-cream/60">
                    <Clock3 className="h-4 w-4 shrink-0 text-brand" aria-hidden />
                    {b.hours}
                  </p>
                </address>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/8 bg-coal py-20" aria-label="Frequently asked questions">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                BEFORE YOU <span className="text-brand">ASK.</span>
              </>
            }
          />
          <Reveal>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((f, i) => (
                <AccordionItem key={f.question} value={`faq-${i}`} className="bg-ink">
                  <AccordionTrigger>{f.question}</AccordionTrigger>
                  <AccordionContent>{f.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
    </>
  );
}
