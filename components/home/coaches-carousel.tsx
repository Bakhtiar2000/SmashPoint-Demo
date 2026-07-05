"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { coaches } from "@/data/coaches";
import { GeoAvatar } from "@/components/illustrations/avatar";
import { Badge } from "@/components/ui/badge";

/** Horizontally scrollable, snap-aligned featured coaches strip. */
export function CoachesCarousel() {
  return (
    <div>
      <ul className="scroll-thin -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6">
        {coaches.map((coach, i) => (
          <motion.li
            key={coach.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="w-[280px] shrink-0 snap-start"
          >
            <Link
              href={`/coaches/${coach.slug}`}
              className="group block overflow-hidden rounded-2xl border border-white/10 bg-coal transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_16px_40px_rgba(214,33,42,0.15)]"
            >
              <div className="relative">
                <GeoAvatar spec={coach.avatar} className="aspect-square w-full transition-transform duration-500 group-hover:scale-[1.03]" showInitials={false} />
                <div className="absolute left-3 top-3">
                  <Badge tone="red">{coach.playStyle}</Badge>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl tracking-wide text-cream group-hover:text-white">
                  {coach.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-wood-light">{coach.title}</p>
                <p className="mt-3 line-clamp-2 text-sm text-cream/55">{coach.specialty}</p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1 font-bold text-cream">
                    <Star className="h-4 w-4 fill-wood-light text-wood-light" aria-hidden />
                    {coach.rating}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-brand opacity-0 transition-opacity group-hover:opacity-100">
                    View profile <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
