"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePreloader } from "./PreloaderContext";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Initializes Lenis smooth scrolling + ScrollTrigger synchronization ONLY after
 * the preloader finishes, keeping the initial main thread completely free.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const { contentReady } = usePreloader();

  useEffect(() => {
    if (!contentReady) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    const onScrollLock = (event: Event) => {
      const locked = Boolean((event as CustomEvent<boolean>).detail);
      if (locked) {
        lenis.scrollTo(0, { immediate: true });
        lenis.stop();
      } else {
        lenis.start();
        ScrollTrigger.refresh();
      }
    };

    window.addEventListener("nr:scroll-lock", onScrollLock);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.removeEventListener("nr:scroll-lock", onScrollLock);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [contentReady]);

  return <>{children}</>;
}
