import React, { useEffect, useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ServiceCards from "@/components/ServiceCards";
import PortfolioWall from "@/components/PortfolioWall";
import BookingFunnel from "@/components/BookingFunnel";
import Footer from "@/components/Footer";
import SceneDivider from "@/components/SceneDivider";
import { track } from "@/lib/analytics";

export default function Home() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [quality, setQuality] = useState("high");

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(rm);
    // Detect low-end device: small width or lack of hover
    const isMobile = window.innerWidth < 768;
    const noHover = window.matchMedia("(hover: none)").matches;
    if (isMobile || noHover) setQuality("low");

    track("home_view");
  }, []);

  return (
    <div className="relative grain">
      <Nav />
      <main>
        <Hero reducedMotion={reducedMotion} quality={quality} />

        <SceneDivider
          number="Scene 02"
          title="Live Shows"
          subtitle="Sound. Light. Story."
        />
        <div id="live-shows" />

        <ServiceCards />

        <SceneDivider
          number="Scene 03"
          title="Private Events"
          subtitle="Design the room. Direct the night."
        />
        <div id="private-events" />

        <SceneDivider
          number="Scene 04"
          title="Content + Brand Experiences"
          subtitle="From single frame to full campaign."
        />
        <div id="brand-experiences" />

        <PortfolioWall />

        <BookingFunnel />
      </main>
      <Footer />
    </div>
  );
}
