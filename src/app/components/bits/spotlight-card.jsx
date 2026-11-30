"use client";

import { useEffect, useRef } from "react";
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
  const point = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  // Throttle to one colour-variable write per frame. Reading the card rect on
  // every pointer event forced a layout between styles and made the spotlight
  // repaint in bursts while the cursor moved.
  function onPointerMove(event) {
    point.current = { x: event.clientX, y: event.clientY };
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--spot-x", `${point.current.x - rect.left}px`);
      node.style.setProperty("--spot-y", `${point.current.y - rect.top}px`);
    });
  }

  useEffect(() => {
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn(
        "group/spotlight relative overflow-hidden rounded-[26px] border border-line bg-surface/95",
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
