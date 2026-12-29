"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NARRATIVE_STICKERS, NARRATIVE_TEXT } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const WORDS = NARRATIVE_TEXT.split(" ");

export function CharcoalNarrativeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stickerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const wordLitRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const litWords = wordLitRefs.current.filter(Boolean) as HTMLSpanElement[];
      const stickers = stickerRefs.current.filter(Boolean) as HTMLDivElement[];

      if (prefersReduced) {
        gsap.set(litWords, { opacity: 1 });
        gsap.set(progressBarRef.current, { scaleX: 1 });
        return;
      }

      if (!isMobile) {
        // ---- DESKTOP: Pinned horizontal scroll + parallax stickers + opacity word illumination ----
        const track = trackRef.current;
        if (!track) return;

        const getScrollDistance = () => {
          return Math.max(track.scrollWidth - window.innerWidth * 0.65, 900);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.round(getScrollDistance() * 1.15)}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              // Illuminate each word from muted grey -> white strictly via opacity
              const total = litWords.length;
              for (let i = 0; i < total; i++) {
                const start = (i / total) * 0.88;
                const span = 0.085;
                const o = Math.min(1, Math.max(0, (p - start) / span));
                litWords[i].style.opacity = o.toFixed(3);
              }
            },
          },
        });

        // Move one long sentence sideways using transform only
        tl.fromTo(
          track,
          { x: () => window.innerWidth * 0.24 },
          { x: () => -getScrollDistance(), ease: "none", duration: 1 },
          0
        );

        // Floating stickers drift gently inside safe upper/lower bands without hitting header or edge
        stickers.forEach((el, idx) => {
          const depth = NARRATIVE_STICKERS[idx]?.depth ?? 0.7;
          tl.fromTo(
            el,
            { x: 55 * depth, y: idx % 2 === 0 ? 10 : -10 },
            {
              x: -180 * depth,
              y: idx % 2 === 0 ? -14 : 14,
              ease: "none",
              duration: 1,
            },
            0
          );
        });

        // GPU-composited progress indicator
        tl.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: "none", duration: 1 },
          0
        );
      } else {
        // ---- MOBILE: Vertical scroll word-by-word reveal (no pin, no horizontal overflow) ----
        gsap.set(litWords, { opacity: 0 });
        ScrollTrigger.create({
          trigger: section,
          start: "top 72%",
          end: "bottom 58%",
          scrub: 0.5,
          onUpdate: (self) => {
            const p = self.progress;
            const total = litWords.length;
            for (let i = 0; i < total; i++) {
              const start = (i / total) * 0.86;
              const o = Math.min(1, Math.max(0, (p - start) / 0.1));
              litWords[i].style.opacity = o.toFixed(3);
            }
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [isMobile]);

  const activeStickers = isMobile
    ? NARRATIVE_STICKERS.filter((s) => s.mobile)
    : NARRATIVE_STICKERS;

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-label="About Nikhil Raut creative philosophy"
      className="relative w-full overflow-hidden bg-[#17181C] text-white"
    >
      {/* Lightweight subtle atmospheric glow (zero expensive filter: blur() pass) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,201,20,0.08) 0%, rgba(23,24,28,0) 48%)",
        }}
        aria-hidden="true"
      />

      {!isMobile ? (
        /* ---- DESKTOP PINNED HORIZONTAL STAGE ---- */
        <div className="relative flex h-screen w-full flex-col justify-between overflow-hidden px-12 py-24">
          {/* Top metadata label */}
          <div className="relative z-20 flex items-center justify-between pt-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFC914]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFC914]" />
              <span>Design Philosophy</span>
            </div>
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/45">
              Keep scrolling →
            </span>
          </div>

          {/* Floating stickers layer */}
          <div
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
            aria-hidden="true"
          >
            {activeStickers.map((sticker, idx) => (
              <div
                key={sticker.id}
                ref={(el) => {
                  stickerRefs.current[idx] = el;
                }}
                className="absolute will-change-transform"
                style={{
                  top: sticker.top,
                  left: sticker.left,
                }}
              >
                <div
                  className="animate-sticker-float rounded-full px-5 py-2.5 text-sm font-bold tracking-tight shadow-[0_14px_30px_rgba(0,0,0,0.32)]"
                  style={{
                    backgroundColor: sticker.bg,
                    color: sticker.ink,
                    transform: `rotate(${sticker.rotate}deg)`,
                    animationDelay: `${idx * 0.45}s`,
                  }}
                >
                  {sticker.label}
                </div>
              </div>
            ))}
          </div>

          {/* One long horizontal sentence track */}
          <div className="relative z-20 flex flex-1 items-center">
            <div
              ref={trackRef}
              className="whitespace-nowrap will-change-transform"
            >
              <p className="text-[clamp(3.3rem,6.4vw,6.1rem)] font-bold leading-[1.06] tracking-[-0.04em]">
                {WORDS.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="relative mr-[0.26em] inline-block"
                  >
                    {/* Base muted grey layer */}
                    <span className="text-[#454852]">{word}</span>
                    {/* White overlay animated strictly via opacity */}
                    <span
                      ref={(el) => {
                        wordLitRefs.current[idx] = el;
                      }}
                      className="absolute inset-0 text-white opacity-0 will-change-[opacity]"
                      aria-hidden="true"
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Bottom scroll progress bar */}
          <div className="relative z-20 flex items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
              01
            </span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/12">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#FFC914] will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
              04
            </span>
          </div>
        </div>
      ) : (
        /* ---- MOBILE VERTICAL WORD REVEAL ---- */
        <div className="relative px-6 py-24">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFC914]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFC914]" />
            <span>Design Philosophy</span>
          </div>

          {/* Fewer stickers neatly placed as a compact pill row on mobile */}
          <div className="mb-8 flex flex-wrap gap-2" aria-hidden="true">
            {activeStickers.map((sticker) => (
              <span
                key={sticker.id}
                className="inline-block rounded-full px-3.5 py-1.5 text-xs font-bold tracking-tight shadow-md"
                style={{
                  backgroundColor: sticker.bg,
                  color: sticker.ink,
                  transform: `rotate(${sticker.rotate * 0.5}deg)`,
                }}
              >
                {sticker.label}
              </span>
            ))}
          </div>

          <p className="text-[clamp(1.9rem,8vw,2.8rem)] font-bold leading-[1.18] tracking-[-0.035em]">
            {WORDS.map((word, idx) => (
              <span
                key={`${word}-m-${idx}`}
                className="relative mr-[0.26em] inline-block"
              >
                <span className="text-[#454852]">{word}</span>
                <span
                  ref={(el) => {
                    wordLitRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 text-white opacity-0 will-change-[opacity]"
                  aria-hidden="true"
                >
                  {word}
                </span>
              </span>
            ))}
          </p>
        </div>
      )}
    </section>
  );
}
