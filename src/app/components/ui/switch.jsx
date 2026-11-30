"use client";

import { cn } from "@/app/lib/utils";

export function Switch({ checked, onCheckedChange, className, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onCheckedChange?.(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime/40",
        checked
          ? "border-lime/40 bg-lime/25"
          : "border-white/12 bg-white/[0.06]",
        className,
      )}
    >
      <span
        className={cn(
          "block size-[18px] rounded-full transition-transform duration-300",
          checked
            ? "translate-x-[18px] bg-lime shadow-[0_0_14px_rgba(215,255,95,0.55)]"
            : "translate-x-0 bg-white/45",
        )}
      />
    </button>
  );
}
