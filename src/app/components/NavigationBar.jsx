"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Aperture, ArrowUpRight, Menu, X } from "lucide-react";
import { buttonVariants } from "./ui/button";
import { cn } from "@/app/lib/utils";

const LINKS = [
  { id: "editor", label: "Studio" },
  { id: "features", label: "Features" },
  { id: "stats", label: "Numbers" },
  { id: "about", label: "Workflow" },
];

export default function NavigationBar({ scrollToSection }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const ids = ["hero", ...LINKS.map((link) => link.id)];
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
      // Pick the section closest to the reading line. The sections are not in
      // the same order as the links, so "last one above the line" lit the
      // wrong item once the studio scrolled under the header.
      let current = "hero";
      let closest = -Infinity;
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top;
        if (top <= 150 && top > closest) {
          closest = top;
          current = id;
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function go(id) {
    setOpen(false);
    scrollToSection(id);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "border-b transition-[background-color,border-color] duration-500",
          scrolled
            ? "border-white/[0.07] bg-canvas/95"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            onClick={() => go("hero")}
            className="group flex items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-lime/40"
            aria-label="ImageKFormat home"
          >
            <span className="relative grid size-9 place-items-center overflow-hidden rounded-[11px] bg-lime text-[#090a07] shadow-[0_10px_30px_-12px_rgba(215,255,95,0.65)] transition-transform duration-300 group-hover:-rotate-6">
              <Aperture className="size-5" strokeWidth={2.2} />
              <span className="absolute inset-x-0 top-0 h-px bg-white/60" />
            </span>
            <span className="flex items-baseline gap-1 text-[15px] font-bold tracking-[-0.035em]">
              image<span className="font-display text-[18px] font-normal italic">K</span>
              format
            </span>
          </button>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.04] p-1 md:flex"
          >
            {LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[12px] font-medium transition-colors duration-300",
                  active === link.id
                    ? "text-[#0a0b06]"
                    : "text-muted hover:text-ink",
                )}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-lime"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go("editor")}
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden group/cta sm:inline-flex",
              )}
            >
              Open studio
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-ink/70 transition-colors hover:border-white/25 hover:text-ink md:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
        <div className="relative h-px w-full overflow-hidden">
          <div
            className={cn(
              "absolute inset-y-0 left-0 bg-gradient-to-r from-lime/0 via-lime/60 to-cyan/0 transition-opacity duration-500",
              scrolled ? "opacity-100" : "opacity-0",
            )}
            style={{ width: "100%" }}
          />
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-white/[0.07] bg-canvas px-5 pb-5 pt-2 shadow-2xl md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {LINKS.map((link, index) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * index }}
                  onClick={() => go(link.id)}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-left text-[14px] text-ink/75 transition-colors hover:bg-white/[0.04] hover:text-ink"
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5 text-muted" />
                </motion.button>
              ))}
              <button
                type="button"
                onClick={() => go("editor")}
                className={cn(buttonVariants(), "mt-3 w-full")}
              >
                Open studio
                <ArrowUpRight className="size-4" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
