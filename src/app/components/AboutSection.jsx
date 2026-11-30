"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Download,
  Sparkles,
  UploadCloud,
  Wand2,
  Zap,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";
import { Card } from "./ui/card";
import { cn } from "@/app/lib/utils";

const STEPS = [
  {
    icon: UploadCloud,
    title: "Upload",
    copy: "Drop a file or choose one from your device. The studio takes JPG, PNG, WebP, AVIF and GIF.",
  },
  {
    icon: Zap,
    title: "Optimise",
    copy: "One click finds the smallest file that still looks sharp — or set the exact format and size yourself.",
  },
  {
    icon: Wand2,
    title: "Transform",
    copy: "Strip a background, resize to your layout, convert formats and keep transparency intact.",
  },
  {
    icon: Download,
    title: "Download",
    copy: "Take the finished file. The original stays where you left it, untouched.",
  },
];

const PRINCIPLES = ["Private by default", "No watermark", "Free to use"];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <Badge variant="outline" className="gap-2">
            <span className="size-1 rounded-full bg-lime" />
            The workflow
          </Badge>

          <h2 className="mt-5 max-w-[16ch] text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
            From camera roll
            <span className="block text-white/35">
              to{" "}
              <span className="font-display font-normal italic text-lime">production.</span>
            </span>
          </h2>

          <p className="mt-5 max-w-[42ch] text-[13.5px] leading-relaxed text-muted">
            ImageKFormat is built around one idea: the edit should take less
            time than the upload. No accounts, no presets to learn, no desktop
            software — just the four moves you actually need before a file goes
            live.
          </p>

          <ul className="mt-7 space-y-3">
            {PRINCIPLES.map((principle) => (
              <li
                key={principle}
                className="flex items-center gap-2.5 text-[12px] text-white/55"
              >
                <span className="grid size-4 shrink-0 place-items-center rounded-full border border-lime/25 bg-lime/[0.08]">
                  <Check className="size-2.5 text-lime" strokeWidth={3} />
                </span>
                {principle}
              </li>
            ))}
          </ul>

          <a
            href="#editor"
            className={cn(buttonVariants({ variant: "outline" }), "group mt-8")}
          >
            Open the studio
            <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle,rgba(215,255,95,0.09),transparent_65%)] blur-2xl"
          />

          <Card className="overflow-hidden p-4 sm:p-5">
            <div className="flex items-center justify-between px-1 pb-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                studio / workflow
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-lime/20 bg-lime/[0.07] px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-lime/80">
                <span className="size-1 rounded-full bg-lime" />
                ready
              </span>
            </div>

            <div className="relative space-y-1.5">
              <span
                aria-hidden="true"
                className="absolute bottom-7 left-[30px] top-7 w-px bg-gradient-to-b from-lime/30 via-white/10 to-transparent"
              />

              {STEPS.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.16 + index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative flex items-start gap-3 rounded-2xl border border-transparent px-2 py-2.5 transition-colors duration-300 hover:border-white/[0.07] hover:bg-white/[0.025] sm:gap-4 sm:px-3"
                  >
                    <span className="relative grid size-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-[#121517] text-white/45 transition-colors duration-300 group-hover:border-lime/25 group-hover:text-lime">
                      <Icon className="size-[18px]" strokeWidth={1.7} />
                    </span>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[8.5px] text-lime/50">
                          0{index + 1}
                        </span>
                        <h3 className="text-[12.5px] font-semibold text-ink">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-1 max-w-[40ch] text-[10.5px] leading-relaxed text-white/35">
                        {step.copy}
                      </p>
                    </div>

                    <span className="hidden pt-2 font-mono text-[8px] text-white/15 sm:block">
                      {index === STEPS.length - 1 ? "done" : "step"}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.06] px-2 pt-4">
              <span className="flex items-center gap-1.5 text-[9.5px] text-white/25">
                <Sparkles className="size-3 text-lime/60" />
                Average pass: under 12 seconds
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/15">
                no queue
              </span>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
