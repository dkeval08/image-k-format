"use client";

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
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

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
