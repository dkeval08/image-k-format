"use client";

import { ArrowUp, ArrowUpRight, Aperture, Github, Sparkles } from "lucide-react";
import { buttonVariants } from "./ui/button";
import { cn } from "@/app/lib/utils";

const LINKS = [
  { id: "editor", label: "Studio" },
  { id: "features", label: "Features" },
  { id: "stats", label: "Numbers" },
  { id: "about", label: "Workflow" },
];

export default function FooterSection({ scrollToSection }) {
  return (
    <footer className="relative px-5 pb-8 pt-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[30px] border border-line bg-surface/65 px-6 py-12 text-center backdrop-blur-xl sm:px-10 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_100%_at_50%_0%,rgba(215,255,95,0.13),transparent_62%)]"
          />
          <div className="absolute inset-x-16 top-0 h-px studio-edge" />
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.2em] text-white/40">
              <Sparkles className="size-3 text-lime" />
              Ready when you are
            </span>

            <h2 className="mx-auto mt-6 max-w-[18ch] text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[0.96] tracking-[-0.05em] text-ink">
              Ready to lighten
              <span className="block text-white/35">
                the{" "}
                <span className="font-display font-normal italic text-lime">web?</span>
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-[40ch] text-[12.5px] leading-relaxed text-muted">
              Drop one image, see the difference, keep the smaller file. No
              account and no watermark — just a faster page.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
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
                onClick={() => scrollToSection("hero")}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group")}
              >
                Back to top
                <ArrowUp className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-b border-white/[0.06] pb-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <button
              type="button"
              onClick={() => scrollToSection("hero")}
              className="group flex items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-lime/40"
              aria-label="ImageKFormat home"
            >
              <span className="grid size-8 place-items-center rounded-[10px] bg-lime text-[#090a07] transition-transform duration-300 group-hover:-rotate-6">
                <Aperture className="size-4" strokeWidth={2.2} />
              </span>
              <span className="flex items-baseline gap-1 text-[14px] font-bold tracking-[-0.035em] text-ink">
                image<span className="font-display text-[17px] font-normal italic text-lime">K</span>
                format
              </span>
            </button>
            <p className="mt-4 max-w-[32ch] text-[11.5px] leading-relaxed text-white/35">
              A small studio for the last step before an image goes live:
              format, size, weight and background — handled.
            </p>
            <p className="mt-4 font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/20">
              Built by Keval Dhandhukiya
            </p>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">
              Navigate
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="text-[11.5px] text-white/45 transition-colors duration-200 hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">
              Elsewhere
            </p>
            <div className="mt-4 space-y-2.5">
              <a
                href="https://github.com/dkeval08"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[11.5px] text-white/45 transition-colors duration-200 hover:text-ink"
              >
                <Github className="size-3.5" />
                github.com/dkeval08
                <ArrowUpRight className="size-3 text-white/20" />
              </a>
              <p className="flex items-center gap-2 text-[11.5px] text-white/25">
                <Sparkles className="size-3.5 text-lime/40" />
                Free tools, no sign-up
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-[9.5px] text-white/20">
            © {new Date().getFullYear()} ImageKFormat. Every image, the right format.
          </p>
          <div className="flex items-center gap-4 font-mono text-[8px] uppercase tracking-[0.14em] text-white/15">
            <span>JPG</span>
            <span>PNG</span>
            <span>WEBP</span>
            <span>AVIF</span>
            <span>GIF</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
