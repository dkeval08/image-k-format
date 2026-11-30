"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * Window-level smooth scrolling. The ref is exposed so buttons can navigate
 * through the same easing curve instead of fighting it with scrollIntoView.
 * Users who ask for reduced motion keep the native, instant scroll.
 */
export default function useSmoothScroll() {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      smoothWheel: true,
      syncTouch: false,
    });

    lenisRef.current = lenis;

    let frame = 0;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // The studio grows and shrinks between steps. Without this the virtual
    // scroll limit can stay stuck at the height of the first step.
    const resizeObserver = new ResizeObserver(() => lenis.resize());
    if (document.body) resizeObserver.observe(document.body);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
