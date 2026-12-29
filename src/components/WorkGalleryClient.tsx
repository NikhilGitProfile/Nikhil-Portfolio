"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WORK_CATEGORIES, WORK_PROJECTS, type ProjectCategory } from "@/data/projects";
import { WorkProjectCard } from "./WorkProjectCard";

gsap.registerPlugin(Flip, ScrollTrigger);

export function WorkGalleryClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const hasMountedRef = useRef(false);

  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return WORK_PROJECTS;
    return WORK_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Header masked text reveal on load + initial card scroll reveals (no preloader/3D/pinning)
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set("[data-reveal-load], [data-flip-card]", {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });
        return;
      }

      gsap.fromTo(
        "[data-reveal-load]",
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        "[data-flip-card]",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
          delay: 0.18,
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  // Smooth GSAP Flip layout animation whenever filter pill switches
  useLayoutEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const state = flipStateRef.current;
    flipStateRef.current = null;
    if (!state) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    Flip.from(state, {
      targets: "[data-flip-card]",
      duration: 0.48,
      ease: "power3.inOut",
      stagger: 0.035,
      scale: true,
      absolute: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.92, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.42, ease: "power3.out" }
        ),
      onLeave: (elements) =>
        gsap.to(elements, {
          opacity: 0,
          scale: 0.92,
          duration: 0.28,
          ease: "power2.in",
        }),
      onComplete: () => {
        ScrollTrigger.refresh();
      },
    });
  }, [activeCategory]);

  const handleSelectCategory = (category: "All" | ProjectCategory) => {
    if (category === activeCategory) return;
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll("[data-flip-card]");
      flipStateRef.current = Flip.getState(cards);
    }
    setActiveCategory(category);
  };

  return (
    <div ref={containerRef} className="mx-auto max-w-6xl px-6 pt-32 pb-20 sm:pt-36 sm:pb-28">
      {/* Header with masked load reveal */}
      <header className="max-w-3xl">
        <div className="overflow-hidden">
          <div
            data-reveal-load
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#17181C] shadow-[0_6px_18px_rgba(23,24,28,0.04)] will-change-transform"
          >
            <span className="h-2 w-2 rounded-full bg-[#FFC914]" />
            <span>Selected Archive</span>
          </div>
        </div>

        <div className="overflow-hidden">
          <h1
            data-reveal-load
            className="text-[clamp(2.9rem,7vw,5.6rem)] font-bold leading-[0.98] tracking-[-0.042em] text-[#17181C] will-change-transform"
          >
            My Work<span className="text-[#FFC914]">.</span>
          </h1>
        </div>

        <div className="overflow-hidden">
          <p
            data-reveal-load
            className="mt-4 max-w-xl text-base leading-relaxed text-[#6E717A] sm:text-lg will-change-transform"
          >
            Brand identities, websites, print pieces, and visual campaigns crafted with clarity.
          </p>
        </div>
      </header>

      {/* Filter Pills */}
      <div className="mt-10 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {WORK_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold tracking-[-0.01em] transition-[transform,background-color,color] duration-200 hover:scale-[1.03] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC914] ${
                  isActive
                    ? "bg-[#17181C] text-white shadow-[0_8px_22px_rgba(23,24,28,0.16)]"
                    : "border border-black/10 bg-white text-[#17181C]/80 hover:border-[#FFC914] hover:bg-[#FFC914]/20 hover:text-[#17181C]"
                }`}
              >
                {category}
                {isActive && (
                  <span
                    className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-[#FFC914] align-middle"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8E919A]">
          Showing {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {/* 2-Column Desktop / 1-Column Mobile Project Grid */}
      <div
        ref={gridRef}
        className="relative mt-10 grid min-h-[380px] grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8"
      >
        {filteredProjects.map((project, idx) => (
          <WorkProjectCard
            key={project.slug}
            project={project}
            priority={idx < 4}
          />
        ))}
      </div>
    </div>
  );
}
