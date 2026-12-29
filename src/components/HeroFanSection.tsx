"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROJECT_CARDS } from "@/data/portfolio";
import { ArtworkCard } from "./ArtworkCard";
import { ProcessInlineIcon } from "./DesignIcons";
import { HERO_TITLE_CLASSES } from "./PreloaderIcons";
import {
  HERO_WORD_DESIGN,
  HERO_WORD_IN,
  HERO_WORD_MOTION,
} from "./HeroPreloader";
import { usePreloader } from "./PreloaderContext";

gsap.registerPlugin(ScrollTrigger);

// Initial peeking positions at the bottom fold
const PEEK_OFFSETS_DESKTOP = [
  { x: -390, y: 120, r: -14 },
  { x: -275, y: 82, r: -9 },
  { x: -165, y: 54, r: -5 },
  { x: -56, y: 38, r: -1.5 },
  { x: 56, y: 38, r: 1.5 },
  { x: 165, y: 54, r: 5 },
  { x: 275, y: 82, r: 9 },
  { x: 390, y: 120, r: 14 },
];

// Scattered burst targets during mid-scroll
const SCATTER_OFFSETS_DESKTOP = [
  { x: -520, y: -240, r: -24 },
  { x: -340, y: -320, r: 16 },
  { x: -155, y: -260, r: -11 },
  { x: 140, y: -310, r: 18 },
  { x: 360, y: -220, r: -15 },
  { x: 520, y: -110, r: 22 },
  { x: -460, y: -40, r: 14 },
  { x: 420, y: 20, r: -18 },
];

// Mobile subset (5 cards) offsets
const PEEK_OFFSETS_MOBILE = [
  { x: -135, y: 90, r: -12 },
  { x: -68, y: 58, r: -6 },
  { x: 0, y: 42, r: 0 },
  { x: 68, y: 58, r: 6 },
  { x: 135, y: 90, r: 12 },
];

const SCATTER_OFFSETS_MOBILE = [
  { x: -160, y: -210, r: -20 },
  { x: -85, y: -265, r: 14 },
  { x: 0, y: -230, r: -8 },
  { x: 90, y: -260, r: 16 },
  { x: 160, y: -195, r: -16 },
];

export function HeroFanSection() {
  const { phase, contentReady } = usePreloader();

  const outerRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const headlineWrapRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const fanWheelWrapRef = useRef<HTMLDivElement>(null);
  const fanWheelSpinRef = useRef<HTMLDivElement>(null);
  const spinTweenRef = useRef<gsap.core.Tween | null>(null);
  const cardsAnimatedRef = useRef(false);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const visibleCards = isMobile
    ? PROJECT_CARDS.filter((c) => c.showOnMobile)
    : PROJECT_CARDS;

  const peekOffsets = isMobile ? PEEK_OFFSETS_MOBILE : PEEK_OFFSETS_DESKTOP;
  const scatterOffsets = isMobile
    ? SCATTER_OFFSETS_MOBILE
    : SCATTER_OFFSETS_DESKTOP;

  // Slide peeking cards + hero badges in smoothly ONLY once contentReady (preloader finished!)
  useEffect(() => {
    if (!contentReady) {
      cardsAnimatedRef.current = false;
      gsap.set([chipRef.current, scrollHintRef.current], {
        opacity: 0,
        y: 14,
      });
      return;
    }

    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || cardsAnimatedRef.current) {
      cards.forEach((card, i) => {
        const peek = peekOffsets[i] ?? { x: 0, y: 60, r: 0 };
        gsap.set(card, { x: peek.x, y: peek.y, rotate: peek.r, scale: 1, opacity: 1 });
      });
      gsap.set([chipRef.current, scrollHintRef.current], { opacity: 1, y: 0 });
      return;
    }

    cardsAnimatedRef.current = true;
    cards.forEach((card, i) => {
      const peek = peekOffsets[i] ?? { x: 0, y: 60, r: 0 };
      gsap.set(card, { x: peek.x, y: peek.y + 130, rotate: peek.r, scale: 0.94, opacity: 0 });
    });

    gsap.to(cards, {
      y: (i) => peekOffsets[i]?.y ?? 60,
      opacity: 1,
      scale: 1,
      duration: 0.68,
      stagger: 0.04,
      ease: "power3.out",
    });
    gsap.to([chipRef.current, scrollHintRef.current], {
      opacity: 1,
      y: 0,
      duration: 0.45,
      stagger: 0.05,
      ease: "power3.out",
    });
  }, [contentReady, isMobile, peekOffsets]);

  // Section 2 ScrollTrigger + continuous wheel initialized ONLY AFTER preloader finishes!
  useEffect(() => {
    if (!contentReady) return;
    const outer = outerRef.current;
    if (!outer) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];

      if (prefersReduced) {
        gsap.set(headlineWrapRef.current, { opacity: 1, y: 0 });
        gsap.set(fanWheelWrapRef.current, { opacity: 1, y: 0, scale: 1 });
        gsap.set(cards, { opacity: 0, pointerEvents: "none" });
        gsap.set([chipRef.current, scrollHintRef.current], { opacity: 1, y: 0 });
        return;
      }

      gsap.set(headlineWrapRef.current, { opacity: 0, y: 50 });
      gsap.set(fanWheelWrapRef.current, {
        opacity: 0,
        y: isMobile ? 160 : 220,
        scale: 0.88,
      });

      if (fanWheelSpinRef.current) {
        spinTweenRef.current = gsap.to(fanWheelSpinRef.current, {
          rotation: 360,
          duration: isMobile ? 38 : 48,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
        });
      }

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: outer,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });

      scrollTl.to(
        [chipRef.current, scrollHintRef.current],
        { opacity: 0, y: -24, duration: 0.14 },
        0
      );
      scrollTl.to(
        titleWrapRef.current,
        {
          y: isMobile ? -170 : -230,
          scale: 0.84,
          opacity: 0,
          duration: 0.38,
          ease: "power2.in",
        },
        0.02
      );

      cards.forEach((card, i) => {
        const sc = scatterOffsets[i] ?? { x: 0, y: -200, r: 0 };
        scrollTl.to(
          card,
          {
            x: sc.x,
            y: sc.y,
            rotate: sc.r,
            scale: 0.86,
            duration: 0.34,
            ease: "power2.out",
          },
          0.04 + (i % 3) * 0.02
        );
      });

      cards.forEach((card, i) => {
        const spreadAngle = (i - (cards.length - 1) / 2) * (isMobile ? 20 : 14);
        scrollTl.to(
          card,
          {
            x: spreadAngle * (isMobile ? 6.5 : 15),
            y: isMobile ? 160 : 210,
            rotate: spreadAngle * 1.1,
            scale: 0.78,
            opacity: 0,
            duration: 0.34,
            ease: "power2.in",
          },
          0.38
        );
      });

      scrollTl.to(
        fanWheelWrapRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          ease: "power3.out",
        },
        0.42
      );

      scrollTl.to(
        headlineWrapRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.36,
          ease: "power3.out",
        },
        0.44
      );
    }, outer);

    return () => {
      spinTweenRef.current = null;
      ctx.revert();
    };
  }, [contentReady, isMobile]);

  const handleFanHover = (hovering: boolean) => {
    if (!spinTweenRef.current) return;
    gsap.to(spinTweenRef.current, {
      timeScale: hovering ? 0.12 : 1,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const wheelCards = isMobile
    ? [...visibleCards, ...visibleCards].slice(0, 8)
    : [...PROJECT_CARDS, ...PROJECT_CARDS.slice(0, 4)];

  const wheelRadius = isMobile ? 265 : 540;
  const wheelDiameter = wheelRadius * 2;
  const wheelCardClass = isMobile ? "w-[108px]" : "w-[152px] lg:w-[172px]";

  const titleVisible = phase !== "playing";

  return (
    <section
      ref={outerRef}
      id="home"
      aria-label="Design in Motion introduction and featured fan"
      className="relative h-[230vh] md:h-[275vh] w-full bg-[#F7F7F5]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Lightweight pure CSS radial glow (zero expensive filter: blur() pass!) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(255,201,20,0.14) 0%, rgba(247,247,245,0) 46%)",
          }}
          aria-hidden="true"
        />

        {/* ---- SECTION 1 LAYER: Semantic Hero <h1> locked identically to Preloader ---- */}
        <div
          ref={titleWrapRef}
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center pb-[6vh] px-6 will-change-transform"
        >
          <div
            ref={chipRef}
            className="absolute top-[25%] md:top-[28%] inline-flex items-center gap-2 rounded-full border border-black/8 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#17181C] opacity-0 shadow-[0_6px_18px_rgba(23,24,28,0.05)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#FFC914]" />
            <span>Nikhil Raut · Graphic &amp; Web Designer</span>
          </div>

          <h1
            aria-label="Design in Motion"
            className={`${HERO_TITLE_CLASSES} flex flex-col items-center justify-center md:flex-row md:flex-nowrap text-center ${
              titleVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="flex flex-nowrap items-center justify-center">
              {HERO_WORD_DESIGN.map((ch, idx) => (
                <span key={`hd-${idx}`} className="inline-block">
                  {ch}
                </span>
              ))}
            </span>
            <span className="hidden md:inline-block whitespace-pre" aria-hidden="true">
              {" "}
            </span>
            <span className="flex flex-nowrap items-center justify-center">
              {HERO_WORD_IN.map((ch, idx) => (
                <span key={`hi-${idx}`} className="inline-block">
                  {ch}
                </span>
              ))}
              <span className="inline-block whitespace-pre" aria-hidden="true">
                {" "}
              </span>
              {HERO_WORD_MOTION.map((ch, idx) => (
                <span key={`hm-${idx}`} className="inline-block">
                  {ch}
                </span>
              ))}
            </span>
          </h1>

          <div
            ref={scrollHintRef}
            className="absolute top-[60%] md:top-[58%] inline-flex flex-col items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#17181C]/55 opacity-0"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-4 w-4 animate-scroll-nudge" />
          </div>
        </div>

        {/* Defer card images, 12-card wheel & ScrollTrigger headline until preloader finishes! */}
        {contentReady && (
          <>
            {/* ---- SECTION 1 -> 2 SCATTERING PEEKING CARDS ---- */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-[-40px] z-30 flex items-end justify-center"
              aria-hidden="true"
            >
              <div className="relative flex h-[260px] w-full max-w-6xl items-end justify-center">
                {visibleCards.map((project, i) => (
                  <div
                    key={project.id}
                    ref={(el) => {
                      cardRefs.current[i] = el;
                    }}
                    className={`absolute bottom-0 origin-bottom will-change-transform ${
                      isMobile ? "w-[116px]" : "w-[172px] lg:w-[196px]"
                    }`}
                  >
                    <ArtworkCard project={project} showCaption={false} priority={true} />
                  </div>
                ))}
              </div>
            </div>

            {/* ---- SECTION 2 LAYER: Mixed-tone Headline + CTA ---- */}
            <div
              ref={headlineWrapRef}
              className="pointer-events-auto absolute inset-x-0 top-[14%] sm:top-[15%] z-30 mx-auto flex max-w-4xl flex-col items-center px-6 text-center will-change-transform"
            >
              <h2 className="text-[clamp(2rem,4.9vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#17181C]">
                <span className="text-[#92959E]">From concept </span>
                <ProcessInlineIcon className="mx-1 inline-block h-[0.82em] w-[0.82em] align-[-0.1em] drop-shadow-[0_6px_14px_rgba(255,201,20,0.45)]" />
                <span className="text-[#17181C]"> to product, </span>
                <span className="text-[#92959E]">built through </span>
                <span className="text-[#17181C]">real process</span>
              </h2>

              <div className="mt-7 sm:mt-8">
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#17181C] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_14px_30px_rgba(23,24,28,0.18)] transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98]"
                >
                  <span>View All Work</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFC914] text-[#17181C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>
            </div>

            {/* ---- SECTION 2 LAYER: Continuously Rotating Curved Card Fan ---- */}
            <div
              ref={fanWheelWrapRef}
              onMouseEnter={() => handleFanHover(true)}
              onMouseLeave={() => handleFanHover(false)}
              className="absolute left-1/2 bottom-0 z-20 -translate-x-1/2 will-change-transform"
              style={{
                width: `${wheelDiameter}px`,
                height: `${wheelDiameter}px`,
                marginBottom: isMobile ? "-405px" : "-895px",
              }}
            >
              <div
                ref={fanWheelSpinRef}
                className="relative h-full w-full will-change-transform"
              >
                {wheelCards.map((project, i) => {
                  const angle = (360 / wheelCards.length) * i;
                  return (
                    <div
                      key={`${project.id}-fan-${i}`}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${wheelRadius}px)`,
                      }}
                    >
                      <div className={wheelCardClass}>
                        <ArtworkCard project={project} showCaption={true} priority={true} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
