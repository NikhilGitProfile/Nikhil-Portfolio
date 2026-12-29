"use client";

import React from "react";
import dynamic from "next/dynamic";
import { usePreloader } from "./PreloaderContext";

// Dynamically imported ONLY after preloader finishes so their JS, ScrollTriggers,
// below-the-fold images, and R3F/Three.js chunks do not load or execute during the preloader.
const PortalComputerSection = dynamic(
  () =>
    import("./PortalComputerSection").then((m) => m.PortalComputerSection),
  { ssr: false }
);
const CharcoalNarrativeSection = dynamic(
  () =>
    import("./CharcoalNarrativeSection").then((m) => m.CharcoalNarrativeSection),
  { ssr: false }
);
const ProcessStickySection = dynamic(
  () =>
    import("./ProcessStickySection").then((m) => m.ProcessStickySection),
  { ssr: false }
);
const Footer = dynamic(() => import("./Footer").then((m) => m.Footer), {
  ssr: false,
});

export function HomeBelowFold() {
  const { contentReady } = usePreloader();

  if (!contentReady) {
    return null;
  }

  return (
    <>
      <PortalComputerSection />
      <CharcoalNarrativeSection />
      <ProcessStickySection />
      <Footer />
    </>
  );
}
