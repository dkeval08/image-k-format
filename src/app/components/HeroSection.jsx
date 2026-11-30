"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  GripVertical,
  Sparkles,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";
import { cn } from "@/app/lib/utils";

const FORMATS = ["JPG", "PNG", "WEBP", "AVIF", "GIF"];

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroSection({ scrollToSection }) {
  return (
    <section id="hero" className="relative px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:pb-24 lg:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
        <div className="relative z-10">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fade}
            custom={0}
          >
            <Badge className="gap-2 border-white/12 bg-white/[0.04] py-1.5 pl-2 pr-3 text-white/70">
              <span className="grid size-4 place-items-center rounded-full bg-lime text-[#0a0b06]">
                <Sparkles className="size-2.5" strokeWidth={2.5} />
              </span>
              Image studio · no sign-up
            </Badge>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={fade}
            custom={0.08}
            className="mt-6 max-w-[15ch] text-[clamp(2.9rem,7.6vw,5.2rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-ink"
          >
            Every image,
            <span className="mt-1 block text-white/35">
              the right{" "}
              <span className="font-display font-normal italic tracking-[-0.02em] text-lime">
                format.
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fade}
            custom={0.16}
            className="mt-6 max-w-[47ch] text-[15px] leading-relaxed text-muted sm:text-base"
          >
            Drop a photo and leave with a lighter, cleaner file. Convert,
            resize, optimise and strip backgrounds in one calm studio — no
            account, no watermark, no clutter.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fade}
            custom={0.24}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollToSection("editor")}
              className={cn(buttonVariants({ size: "lg" }), "group")}
            >
              Open the studio
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("features")}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group")}
            >
              Explore the tools
              <ArrowDown className="size-4 text-muted transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fade}
            custom={0.32}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-white/40"
          >
            {["No account needed", "Files auto-expire", "Free to use"].map(
              (item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <Check className="size-3 text-lime/80" strokeWidth={2.5} />
                  {item}
                </span>
              ),
            )}
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fade}
            custom={0.4}
            className="mt-10 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-6"
          >
            <span className="mr-1 text-[10px] font-medium uppercase tracking-[0.28em] text-white/30">
              Works with
            </span>
            {FORMATS.map((format) => (
              <span
                key={format}
                className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1 font-mono text-[9.5px] tracking-[0.08em] text-white/45"
              >
                {format}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[540px] lg:mx-0 lg:ml-auto"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(circle,rgba(215,255,95,0.14),transparent_66%)] blur-2xl"
          />

          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#0d0f11]/90 shadow-[0_50px_120px_-45px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
          >
            <div className="absolute inset-x-8 top-0 h-px studio-edge" />

            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
              <span className="flex gap-1.5">
                <span className="size-2 rounded-full bg-white/15" />
                <span className="size-2 rounded-full bg-white/10" />
                <span className="size-2 rounded-full bg-white/[0.07]" />
              </span>
              <div className="ml-2 flex h-6 flex-1 items-center gap-1.5 rounded-md border border-white/[0.06] bg-black/25 px-2.5">
                <span className="size-1 rounded-full bg-lime/70" />
                <span className="font-mono text-[8.5px] tracking-[0.04em] text-white/30">
                  studio.imagekformat.app
                </span>
              </div>
              <span className="rounded-full border border-lime/20 bg-lime/10 px-2 py-0.5 text-[7.5px] font-semibold uppercase tracking-[0.16em] text-lime/90">
                Live
              </span>
            </div>

            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-7 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.04] font-mono text-[8px] text-lime">
                  IMG
                </span>
                <div>
                  <p className="text-[10.5px] font-medium text-white/80">
                    dunes-at-dawn.jpg
                  </p>
                  <p className="font-mono text-[8px] text-white/30">
                    4032 × 3024 · 4.8 MB
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-white/[0.08] px-2 py-0.5 text-[7.5px] font-medium uppercase tracking-[0.14em] text-white/35">
                Original
              </span>
            </div>

            <div className="relative mx-3 overflow-hidden rounded-[18px] border border-white/[0.07]">
              <div className="relative aspect-[16/11] overflow-hidden bg-[#1b1220]">
                <div className="absolute inset-0 bg-[linear-gradient(180deg,#17111f_0%,#3b2334_34%,#8c4c4b_56%,#d89267_72%,#f3c48c_82%,#2a1a16_100%)]" />
                <div className="absolute left-[18%] top-[22%] size-16 rounded-full bg-[#ffddb0] shadow-[0_0_55px_18px_rgba(255,166,110,0.4)]" />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[56%] bg-[#2a1822]"
                  style={{
                    clipPath:
                      "polygon(0 46%, 16% 32%, 34% 44%, 52% 24%, 72% 40%, 88% 26%, 100% 40%, 100% 100%, 0 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[42%] bg-[#140d13]"
                  style={{
                    clipPath:
                      "polygon(0 55%, 20% 38%, 39% 54%, 58% 34%, 80% 50%, 100% 32%, 100% 100%, 0 100%)",
                  }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_20%_0%,transparent_40%,rgba(8,9,10,0.55)_100%)]" />

                <div className="absolute inset-y-0 left-1/2 w-px bg-white/60 shadow-[0_0_16px_rgba(255,255,255,0.4)]">
                  <span className="absolute left-1/2 top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-black/40 text-white/85 backdrop-blur">
                    <GripVertical className="size-3.5" />
                  </span>
                </div>

                <span className="absolute left-2.5 top-2.5 rounded-full bg-black/35 px-2 py-0.5 text-[7.5px] uppercase tracking-[0.16em] text-white/60 backdrop-blur">
                  Original
                </span>
                <span className="absolute right-2.5 top-2.5 rounded-full border border-lime/25 bg-lime/15 px-2 py-0.5 text-[7.5px] uppercase tracking-[0.16em] text-lime backdrop-blur">
                  WebP
                </span>

                <div className="scan-line absolute inset-x-0 top-0 h-12 bg-[linear-gradient(180deg,transparent,rgba(215,255,95,0.12),transparent)]" />
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] bg-black/25 px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[8.5px] text-white/35">
                    4.8 MB
                  </span>
                  <ArrowUpRight className="size-2.5 rotate-45 text-lime/70" />
                  <span className="font-mono text-[10px] font-semibold text-lime">
                    412 KB
                  </span>
                </div>
                <div className="h-1 w-24 overflow-hidden rounded-full bg-white/[0.08]">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "86%" }}
                    transition={{ duration: 1.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-lime/60 to-lime"
                  />
                </div>
                <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[7.5px] font-semibold text-white/55">
                  −91%
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-1.5">
                {["WebP", "AVIF", "PNG"].map((format, index) => (
                  <span
                    key={format}
                    className={cn(
                      "rounded-md px-2 py-1 font-mono text-[8px] tracking-[0.04em]",
                      index === 0
                        ? "bg-lime text-[#0a0b06]"
                        : "border border-white/[0.07] text-white/30",
                    )}
                  >
                    {format}
                  </span>
                ))}
              </div>
              <span className="flex items-center gap-1 text-[8.5px] text-white/30">
                <span className="size-1 rounded-full bg-lime" />
                Ready to download
              </span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute -right-3 -top-5 hidden items-center gap-2 rounded-2xl border border-white/10 bg-[#0d0f11]/90 px-3 py-2 shadow-2xl backdrop-blur-xl sm:flex"
          >
            <span className="grid size-7 place-items-center rounded-lg bg-lime/10 text-lime">
              <Sparkles className="size-3.5" />
            </span>
            <div>
              <p className="text-[9px] font-semibold text-white/85">
                Auto optimised
              </p>
              <p className="font-mono text-[7.5px] text-white/35">
                91% smaller · no visible loss
              </p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
            className="absolute -bottom-12 -left-5 hidden rounded-2xl border border-white/10 bg-[#0d0f11]/90 px-3 py-2.5 shadow-2xl backdrop-blur-xl sm:block"
          >
            <div className="flex items-center gap-2">
              <span className="flex -space-x-1.5">
                {["#d7ff5f", "#8ce8ff", "#ff7a45"].map((color) => (
                  <span
                    key={color}
                    className="size-5 rounded-full border-2 border-[#0d0f11]"
                    style={{
                      background: `linear-gradient(135deg, ${color}, rgba(255,255,255,0.12))`,
                    }}
                  />
                ))}
              </span>
              <div>
                <p className="text-[9px] font-semibold text-white/80">
                  12,480 files today
                </p>
                <p className="font-mono text-[7.5px] text-white/30">
                  processed in the studio
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
