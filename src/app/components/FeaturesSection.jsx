"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Crop,
  FileImage,
  Shrink,
  Sparkles,
  Wand2,
  Zap,
} from "lucide-react";
import SpotlightCard from "./bits/spotlight-card";
import { Badge } from "./ui/badge";
import { cn } from "@/app/lib/utils";

const FEATURES = [
  {
    icon: FileImage,
    title: "Format conversion",
    description:
      "Move between JPEG, PNG, WebP and AVIF without opening a desktop app. The studio keeps the colours and drops the weight.",
    meta: "JPG · PNG · WEBP · AVIF",
  },
  {
    icon: Zap,
    title: "Auto optimisation",
    description:
      "Quality that holds up on a retina screen, at a fraction of the original bytes. One click, no sliders to guess.",
    meta: "Up to 90% lighter",
  },
  {
    icon: Wand2,
    title: "Background removal",
    description:
      "Clean cut-outs for product shots, portraits and thumbnails — with transparency preserved in PNG and WebP.",
    meta: "Transparent PNG",
  },
  {
    icon: Crop,
    title: "Smart resizing",
    description:
      "Set the exact width and height your layout expects. Images are resized with intent, not stretched into place.",
    meta: "Exact pixels",
  },
];

function FormatVisual() {
  return (
    <div className="mt-7 rounded-2xl border border-white/[0.06] bg-black/25 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-2">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/[0.05] font-mono text-[8px] text-white/50">
            PNG
          </span>
          <div className="min-w-0">
            <p className="truncate text-[10px] font-medium text-white/75">
              shoot-042.png
            </p>
            <p className="font-mono text-[8px] text-white/30">4.8 MB</p>
          </div>
        </div>

        <ArrowRight className="size-3.5 shrink-0 text-white/20" />

        <div className="flex min-w-0 items-center gap-2.5 rounded-xl border border-lime/20 bg-lime/[0.07] px-2.5 py-2">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-lime/15 font-mono text-[8px] text-lime">
            WEBP
          </span>
          <div className="min-w-0">
            <p className="truncate text-[10px] font-medium text-lime/90">
              shoot-042.webp
            </p>
            <p className="font-mono text-[8px] text-lime/50">386 KB</p>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        {["JPEG", "PNG", "WEBP", "AVIF", "GIF"].map((format, index) => (
          <span
            key={format}
            className={cn(
              "rounded-md px-2 py-1 font-mono text-[7.5px] tracking-[0.06em]",
              index === 2
                ? "bg-lime text-[#0a0b06]"
                : "border border-white/[0.06] text-white/25",
            )}
          >
            {format}
          </span>
        ))}
        <span className="ml-auto font-mono text-[7.5px] text-white/25">
          −92%
        </span>
      </div>
    </div>
  );
}

function OptimiseVisual() {
  const bars = [
    { label: "Original", width: "100%", value: "4.8 MB", tone: "bg-white/15" },
    { label: "Optimised", width: "36%", value: "412 KB", tone: "bg-lime" },
  ];

  return (
    <div className="mt-7 space-y-3">
      {bars.map((bar) => (
        <div key={bar.label}>
          <div className="mb-1.5 flex items-center justify-between text-[8.5px]">
            <span className="text-white/35">{bar.label}</span>
            <span className={cn("font-mono", bar.label === "Optimised" ? "text-lime" : "text-white/30")}>
              {bar.value}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className={cn("h-full rounded-full", bar.tone)}
              style={{ width: bar.width }}
            />
          </div>
        </div>
      ))}
      <div className="flex items-center gap-1.5 pt-1 text-[8.5px] text-lime/70">
        <Sparkles className="size-2.5" />
        Visual quality preserved
      </div>
    </div>
  );
}

function BackgroundVisual() {
  return (
    <div className="relative mt-7 h-[104px] overflow-hidden rounded-2xl border border-white/[0.06] bg-black/25">
      <div className="checkerboard absolute inset-0 opacity-70" />
      <div className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[20px] bg-gradient-to-br from-[#f2f4ea] to-[#b7c2a1] shadow-[0_18px_45px_-20px_rgba(0,0,0,0.9)]">
        <span className="font-display text-2xl font-normal italic text-[#1a1d16]">K</span>
      </div>
      <span className="absolute bottom-2 left-2 rounded-full border border-white/[0.08] bg-black/40 px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.14em] text-white/45 backdrop-blur">
        transparent
      </span>
      <span className="absolute right-2 top-2 rounded-full border border-lime/20 bg-lime/10 px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.14em] text-lime/80 backdrop-blur">
        cut-out
      </span>
    </div>
  );
}

function ResizeVisual() {
  return (
    <div className="relative mt-7 flex h-[104px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.06] bg-black/25">
      <div className="grid-lines absolute inset-0 opacity-50" />
      <div className="relative h-14 w-24 rounded-lg border border-dashed border-lime/45 bg-lime/[0.06]">
        <span className="absolute -left-px -top-px size-2 rounded-tl border-l border-t border-lime" />
        <span className="absolute -right-px -top-px size-2 rounded-tr border-r border-t border-lime" />
        <span className="absolute -bottom-px -left-px size-2 rounded-bl border-b border-l border-lime" />
        <span className="absolute -bottom-px -right-px size-2 rounded-br border-b border-r border-lime" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[7.5px] text-lime/70">
          1600 × 900
        </span>
      </div>
      <span className="absolute bottom-2 right-2 rounded-full border border-white/[0.08] px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.12em] text-white/30">
        aspect kept
      </span>
    </div>
  );
}

const VISUALS = [FormatVisual, OptimiseVisual, BackgroundVisual, ResizeVisual];
const SIZES = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-4",
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge variant="outline" className="gap-2">
              <span className="size-1 rounded-full bg-lime" />
              What the studio does
            </Badge>
            <h2 className="mt-5 max-w-[17ch] text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
              Fewer tools.
              <span className="block text-white/35">
                Better{" "}
                <span className="font-display font-normal italic text-lime">files.</span>
              </span>
            </h2>
          </div>
          <p className="max-w-[38ch] text-[13.5px] leading-relaxed text-muted lg:pb-2">
            Everything you reach for after a shoot, without the subscription
            wall. Each tool is a single, deliberate step — upload, choose,
            download.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:gap-4 lg:grid-cols-6">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const Visual = VISUALS[index];

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={SIZES[index]}
              >
                <SpotlightCard className="flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between">
                    <span className="grid size-10 place-items-center rounded-xl border border-lime/20 bg-lime/[0.08] text-lime">
                      <Icon className="size-[18px]" strokeWidth={1.7} />
                    </span>
                    <span className="font-mono text-[9px] text-white/20">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.025em] text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-[12.5px] leading-relaxed text-muted">
                    {feature.description}
                  </p>

                  <div className="mt-auto">
                    <Visual />
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/25">
                      {feature.meta}
                    </span>
                    <Shrink className="size-3 text-white/15" aria-hidden="true" />
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-[10.5px] text-white/35">
          <span className="flex items-center gap-2">
            <Sparkles className="size-3 text-lime/70" />
            EXIF metadata stripped by default · HTTPS uploads · files expire
            automatically
          </span>
          <a
            href="#editor"
            className="flex items-center gap-1 text-lime/80 transition-colors hover:text-lime"
          >
            Try the studio
            <ArrowRight className="size-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
