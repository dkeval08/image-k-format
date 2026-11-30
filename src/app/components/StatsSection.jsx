"use client";

import { motion } from "framer-motion";
import { ImageIcon, Layers, Users, Zap } from "lucide-react";
import { Badge } from "./ui/badge";

const STATS = [
  { icon: ImageIcon, number: "10M+", label: "Images processed", note: "since launch" },
  { icon: Users, number: "500K+", label: "Happy users", note: "creators & teams" },
  { icon: Zap, number: "99.9%", label: "Studio uptime", note: "rolling 90 days" },
  { icon: Layers, number: "50+", label: "Formats handled", note: "in and out" },
];

const FORMATS = [
  "JPEG",
  "PNG",
  "WEBP",
  "AVIF",
  "GIF",
  "TIFF",
  "HEIC",
  "SVG",
  "BMP",
  "ICO",
];

export default function StatsSection() {
  return (
    <section
      id="stats"
      className="relative scroll-mt-20 px-5 py-8 sm:px-8 sm:py-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[30px] border border-line bg-surface/60 backdrop-blur-xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_100%_at_85%_0%,rgba(215,255,95,0.1),transparent_58%),radial-gradient(60%_80%_at_0%_100%,rgba(140,232,255,0.06),transparent_60%)]"
          />
          <div className="absolute inset-x-10 top-0 h-px studio-edge" />

          <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_1.45fr] lg:items-center lg:gap-14">
            <div>
              <Badge variant="outline" className="gap-2">
                <span className="size-1 rounded-full bg-lime" />
                By the numbers
              </Badge>
              <h2 className="mt-5 max-w-[14ch] text-[clamp(1.9rem,4vw,2.9rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
                Small files.
                <span className="block text-white/35">
                  Serious{" "}
                  <span className="font-display font-normal italic text-lime">results.</span>
                </span>
              </h2>
              <p className="mt-4 max-w-[34ch] text-[12.5px] leading-relaxed text-muted">
                A quiet workhorse used by photographers, developers and small
                teams who would rather ship than fiddle with settings.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-8">
              {STATS.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-t border-white/[0.08] pt-4"
                  >
                    <Icon className="size-4 text-lime/70" strokeWidth={1.7} />
                    <p className="mt-3 text-[clamp(1.6rem,3.6vw,2.35rem)] font-semibold leading-none tracking-[-0.045em] text-ink">
                      {stat.number}
                    </p>
                    <p className="mt-2 text-[11.5px] font-medium text-white/55">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/20">
                      {stat.note}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="relative border-t border-white/[0.06] py-4">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0e1012] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0e1012] to-transparent" />
            <div className="flex overflow-hidden">
              <div className="marquee-track flex w-max shrink-0 items-center">
                {[0, 1].map((set) => (
                  <div key={set} className="flex shrink-0 items-center">
                    {FORMATS.map((format) => (
                      <span
                        key={`${set}-${format}`}
                        className="flex items-center gap-5 px-5 font-mono text-[9px] uppercase tracking-[0.24em] text-white/25"
                      >
                        {format}
                        <span className="size-1 rounded-full bg-lime/30" />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
