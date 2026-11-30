"use client";

import { useRef } from "react";
import { cn } from "@/app/lib/utils";

/**
 * React Bits-style pointer spotlight. One CSS variable pair and a radial
 * gradient, so the highlight is compositor cheap and works on touch too.
 */
export default function SpotlightCard({
  children,
  className,
  color = "rgba(215,255,95,0.14)",
}) {
  const ref = useRef(null);

  function onPointerMove(event) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn(
        "group/spotlight relative overflow-hidden rounded-[26px] border border-line bg-surface/80 backdrop-blur-xl",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spotlight:opacity-100"
        style={{
          background: `radial-gradient(340px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${color}, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}
