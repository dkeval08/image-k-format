"use client";

import { useCallback } from "react";
import useSmoothScroll from "@/app/lib/use-smooth-scroll";
import AuroraBackground from "./bits/aurora-background";
import NavigationBar from "./NavigationBar";
import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import EditorSection from "./EditorSection";
import StatsSection from "./StatsSection";
import AboutSection from "./AboutSection";
import FooterSection from "./FooterSection";

/**
 * The page shell. The studio itself lives in EditorSection, which owns every
 * upload/transform request; this file only composes the page around it.
 */
const ImageModifier = () => {
  const lenisRef = useSmoothScroll();

  const scrollToSection = useCallback(
    (sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      if (lenisRef.current) {
        // Lenis already honours the section's scroll-mt-20, so adding its own
        // offset here would push the heading twice as far down the page.
        lenisRef.current.scrollTo(element, {
          duration: 1.15,
          onComplete: () => {
            // Images above the target can finish loading mid-animation and
            // push it down. Nudge once the motion settles if that happened.
            const margin =
              Number.parseFloat(getComputedStyle(element).scrollMarginTop) ||
              0;
            const drift = element.getBoundingClientRect().top - margin;
            if (Math.abs(drift) > 12) {
              lenisRef.current?.scrollTo(element, { duration: 0.45 });
            }
          },
        });
        return;
      }

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      element.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [lenisRef],
  );

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <AuroraBackground />

      <NavigationBar scrollToSection={scrollToSection} />

      <main>
        <HeroSection scrollToSection={scrollToSection} />
        <FeaturesSection />
        <EditorSection />
        <StatsSection />
        <AboutSection />
      </main>

      <FooterSection scrollToSection={scrollToSection} />
    </div>
  );
};

export default ImageModifier;
