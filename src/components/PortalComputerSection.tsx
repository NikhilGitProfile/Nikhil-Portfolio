"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Dynamic client-only import so SSR stays lean and fast
const RetroComputer3D = dynamic(() => import("./RetroComputer3D"), {
  ssr: false,
  loading: () => (
    <div
      className="flex h-full w-full items-center justify-center"
      aria-label="Loading 3D computer scene"
    >
      <div className="skeleton-shimmer-yellow h-64 w-64 rounded-[36px] border border-[#17181C]/10 sm:h-80 sm:w-80" />
    </div>
  ),
});

class SceneErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function PortalComputerSection() {
  const outerRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const topLeftLabelRef = useRef<HTMLDivElement>(null);
  const bottomRightLabelRef = useRef<HTMLDivElement>(null);
  const mobileImgWrapRef = useRef<HTMLDivElement>(null);
  const orbOneRef = useRef<HTMLDivElement>(null);
  const orbTwoRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);

  // Lazy-mount the WebGL 3D chunk only when scrolling close to Section 3
  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );
    io.observe(outer);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(portalRef.current, { scale: 1, opacity: 1 });
        gsap.set([topLeftLabelRef.current, bottomRightLabelRef.current], {
          opacity: 1,
          y: 0,
        });
        scrollProgressRef.current = 0.5;
        return;
      }

      // Initial small rounded box centered on the light canvas (transform-only scaling!)
      gsap.set(portalRef.current, {
        scale: isDesktop ? 0.28 : 0.48,
        opacity: 1,
      });
      gsap.set(topLeftLabelRef.current, { opacity: 0, y: 24 });
      gsap.set(bottomRightLabelRef.current, { opacity: 0, y: 24 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outer,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        },
      });

      // Box grows smoothly edge-to-edge via GPU scale only (hides rounded corners cleanly at peak)
      tl.to(
        portalRef.current,
        {
          scale: 1.12,
          duration: 0.42,
          ease: "power2.inOut",
        },
        0
      );

      // Gentle ambient yellow orb parallax (desktop only)
      if (orbOneRef.current && orbTwoRef.current) {
        tl.to(
          orbOneRef.current,
          { x: 90, y: -60, duration: 1, ease: "none" },
          0
        );
        tl.to(
          orbTwoRef.current,
          { x: -100, y: 50, duration: 1, ease: "none" },
          0
        );
      }

      // Mobile static image subtle scroll tilt & scale
      if (mobileImgWrapRef.current) {
        tl.fromTo(
          mobileImgWrapRef.current,
          { scale: 0.86, rotate: -6, y: 20 },
          { scale: 1.02, rotate: 4, y: -12, duration: 1, ease: "none" },
          0
        );
      }

      // Corner callout labels appear once the portal expands open
      tl.to(
        topLeftLabelRef.current,
        { opacity: 1, y: 0, duration: 0.24, ease: "power3.out" },
        0.34
      );
      tl.to(
        bottomRightLabelRef.current,
        { opacity: 1, y: 0, duration: 0.24, ease: "power3.out" },
        0.4
      );
    }, outer);

    return () => ctx.revert();
  }, [isDesktop]);

  const staticFallback = (
    <div
      ref={mobileImgWrapRef}
      className="relative mx-auto aspect-square w-[min(78vw,420px)] overflow-hidden rounded-[36px] border border-[#17181C]/10 bg-[#FFC914] shadow-[0_28px_60px_rgba(23,24,28,0.16)] will-change-transform"
    >
      {!imgLoaded && (
        <div className="skeleton-shimmer-yellow absolute inset-0 z-10" aria-hidden="true" />
      )}
      <img
        src="/images/retro-computer-mobile.jpg"
        alt="Stylized retro CRT computer showcasing Nikhil Raut design craft"
        onLoad={() => setImgLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          imgLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );

  return (
    <section
      ref={outerRef}
      aria-label="Not just visuals — real designs that work"
      className="relative h-[165vh] md:h-[225vh] w-full bg-[#F7F7F5]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Expanding Rounded Portal Plate — strictly transform: scale(...) */}
        <div
          ref={portalRef}
          className="absolute inset-0 overflow-hidden rounded-[48px] shadow-[0_30px_90px_rgba(23,24,28,0.12)] will-change-transform"
          style={{
            background:
              "linear-gradient(150deg, #FFF8D8 0%, #FFE273 48%, #FFC914 100%)",
          }}
        >
          {/* Soft yellow blurred background orbs (desktop only; zero heavy blur on mobile) */}
          <div
            ref={orbOneRef}
            className="pointer-events-none absolute -top-24 -left-24 hidden md:block h-[540px] w-[540px] rounded-full bg-[#FFFDF0]/75 blur-[110px] will-change-transform"
            aria-hidden="true"
          />
          <div
            ref={orbTwoRef}
            className="pointer-events-none absolute -bottom-24 -right-24 hidden md:block h-[560px] w-[560px] rounded-full bg-[#FFA800]/45 blur-[120px] will-change-transform"
            aria-hidden="true"
          />
        </div>

        {/* Top-left Label (unscaled viewport padding for crisp framing) */}
        <div
          ref={topLeftLabelRef}
          className="pointer-events-none absolute left-6 top-24 z-20 sm:left-12 sm:top-28 lg:left-16 will-change-transform"
        >
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#17181C]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#17181C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#17181C]" />
            <span>Craft &amp; Purpose</span>
          </div>
          <h2 className="max-w-xs text-[clamp(2rem,4.4vw,3.8rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#17181C]">
            Not just
            <br />
            visuals
          </h2>
        </div>

        {/* Center 3D Retro Computer (desktop) / Studio Image (mobile) */}
        <div className="relative z-10 flex h-full w-full items-center justify-center px-6">
          {isDesktop === null ? (
            <div className="skeleton-shimmer-yellow h-64 w-64 rounded-[36px] sm:h-80 sm:w-80" />
          ) : isDesktop ? (
            <div className="relative h-[78vh] w-full max-w-4xl">
              {(!nearViewport || !sceneReady) && (
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <div className="skeleton-shimmer-yellow h-72 w-72 rounded-[40px] border border-[#17181C]/10" />
                </div>
              )}
              {nearViewport && (
                <SceneErrorBoundary fallback={staticFallback}>
                  <RetroComputer3D
                    scrollProgressRef={scrollProgressRef}
                    onReady={() => setSceneReady(true)}
                  />
                </SceneErrorBoundary>
              )}
            </div>
          ) : (
            staticFallback
          )}
        </div>

        {/* Bottom-right Label (unscaled viewport padding for crisp framing) */}
        <div
          ref={bottomRightLabelRef}
          className="pointer-events-none absolute bottom-8 right-6 z-20 text-right sm:bottom-12 sm:right-12 lg:bottom-12 lg:right-16 will-change-transform"
        >
          <h2 className="max-w-sm text-[clamp(1.9rem,4.2vw,3.6rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#17181C]">
            Real designs
            <br />
            that work<span className="text-white">.</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm font-medium text-[#17181C]/75">
            Built for clarity, speed, and lasting impression.
          </p>
        </div>
      </div>
    </section>
  );
}
