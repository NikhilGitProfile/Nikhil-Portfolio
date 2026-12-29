"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FlatDesignIcon,
  HERO_TITLE_CLASSES,
  PreloaderPlane,
  ROW1_ICON_SEQUENCE,
  ROW2_ICON_SEQUENCE,
  type PreloaderIconKind,
} from "./PreloaderIcons";
import { usePreloader } from "./PreloaderContext";

gsap.registerPlugin(ScrollTrigger);

interface CharSlot {
  id: string;
  row: 1 | 2;
  char: string;
  icon: PreloaderIconKind;
  hasSpaceBefore: boolean;
}

export const HERO_WORD_DESIGN = ["D", "e", "s", "i", "g", "n"];
export const HERO_WORD_IN = ["i", "n"];
export const HERO_WORD_MOTION = ["M", "o", "t", "i", "o", "n"];

const ROW1_SLOTS: CharSlot[] = HERO_WORD_DESIGN.map((ch, idx) => ({
  id: `r1-${idx}`,
  row: 1,
  char: ch,
  icon: ROW1_ICON_SEQUENCE[idx],
  hasSpaceBefore: false,
}));

const ROW2_SLOTS: CharSlot[] = [...HERO_WORD_IN, ...HERO_WORD_MOTION].map((ch, idx) => ({
  id: `r2-${idx}`,
  row: 2,
  char: ch,
  icon: ROW2_ICON_SEQUENCE[idx % ROW2_ICON_SEQUENCE.length],
  hasSpaceBefore: idx === 2, // space before "M" in "in Motion"
}));

const ALL_SLOTS: CharSlot[] = [...ROW1_SLOTS, ...ROW2_SLOTS];

// Flat geometric shape pieces (dots, bars, triangles) in #17181C & #FFC914
// Pooled across 3 rotating burst waves so we mount only 12 pieces (desktop) / 9 (mobile) instead of 84!
const BURST_SHAPES = [
  { kind: "dot", color: "#FFC914", dx: -26, dy: -22, r: 0, s: 1.0 },
  { kind: "bar", color: "#17181C", dx: 24, dy: -18, r: -34, s: 1.0 },
  { kind: "tri", color: "#FFC914", dx: -22, dy: 22, r: 40, s: 1.0 },
  { kind: "dot", color: "#17181C", dx: 26, dy: 18, r: 0, s: 0.9 },
] as const;
const BURST_WAVES = 3;

interface MeasureRect {
  w: number;
  h: number;
  cx: number;
  cy: number;
}

function lockPageScroll(locked: boolean) {
  if (locked) {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  } else {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }
  window.dispatchEvent(new CustomEvent("nr:scroll-lock", { detail: locked }));
}

function waitForFontsAndFirstPaint(): Promise<void> {
  const fontsReady = document.fonts?.ready ?? Promise.resolve();
  const cap = new Promise<void>((resolve) => setTimeout(resolve, 600));
  return Promise.race([fontsReady.then(() => {}), cap]).then(
    () =>
      // Double rAF guarantees the browser has painted frame 1 before GSAP starts
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      })
  );
}

/**
 * Pure transform + opacity preloader (~2.5s total):
 * - Zero width/height/left/top animation -> ZERO layout thrashing during playback.
 * - Starts ONLY after document.fonts.ready and first frame paint (double rAF).
 * - Never waits on images; plays on every full load/reload, skipped on SPA navigation.
 */
export function HeroPreloader() {
  const { setPhase, shouldSkipPreloader, markPreloaderPlayed } = usePreloader();

  const overlayRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const measureWrapRef = useRef<HTMLDivElement>(null);
  const measureSpaceRef = useRef<HTMLSpanElement>(null);
  const measureRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const letterRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const iconRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const burstPoolRefs = useRef<Array<Array<HTMLDivElement | null>>>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const handleSkip = useCallback(() => {
    tlRef.current?.kill();
    tlRef.current = null;
    markPreloaderPlayed();
    setPhase("revealing");
    lockPageScroll(false);
    if (stageRef.current) {
      gsap.set(stageRef.current, { opacity: 0 });
    }
    if (bgRef.current) {
      gsap.to(bgRef.current, {
        opacity: 0,
        duration: 0.22,
        ease: "power3.out",
        onComplete: () => {
          setPhase("done");
          setHidden(true);
          requestAnimationFrame(() => ScrollTrigger.refresh());
        },
      });
    } else {
      setPhase("done");
      setHidden(true);
    }
  }, [setPhase, markPreloaderPlayed]);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setIsMobile(mobile);

    if (prefersReduced || shouldSkipPreloader()) {
      setPhase("done");
      setHidden(true);
      setMounted(true);
      return;
    }

    setPhase("playing");
    lockPageScroll(true);
    setMounted(true);
  }, [setPhase, shouldSkipPreloader]);

  useEffect(() => {
    if (!mounted || hidden) return;

    let cancelled = false;
    let ctx: gsap.Context | null = null;

    const start = async () => {
      await waitForFontsAndFirstPaint();
      if (cancelled || !overlayRef.current || !stageRef.current || !measureWrapRef.current) {
        return;
      }

      // Measure ONCE before any transform is applied — zero DOM reads during playback!
      const stageRect = stageRef.current.getBoundingClientRect();
      // Exact visual center matching inner zero-box inside `pb-[6vh]`
      const stageStyle = window.getComputedStyle(stageRef.current);
      const padBottom = parseFloat(stageStyle.paddingBottom) || 0;
      const originX = stageRect.left + stageRect.width / 2;
      const originY = stageRect.top + (stageRect.height - padBottom) / 2;

      const measured: Record<string, MeasureRect> = {};
      ALL_SLOTS.forEach((slot) => {
        const el = measureRefs.current[slot.id];
        if (!el) return;
        const r = el.getBoundingClientRect();
        measured[slot.id] = {
          w: r.width > 2 ? r.width : 32,
          h: r.height > 2 ? r.height : 56,
          cx: r.left + r.width / 2 - originX,
          cy: r.top + r.height / 2 - originY,
        };
      });

      const spaceW =
        measureSpaceRef.current && measureSpaceRef.current.getBoundingClientRect().width > 2
          ? measureSpaceRef.current.getBoundingClientRect().width
          : isMobile
            ? 12
            : 22;

      const iconW = isMobile ? 35 : 58;
      const row1Y = measured["r1-0"]?.cy ?? 0;
      const row2Y = measured["r2-0"]?.cy ?? (isMobile ? 48 : 0);

      // Compute exact centered horizontal X centers for every active item at state (r1Done, r2Shown, r2Done)
      const computeRow = (slots: CharSlot[], doneCount: number, withMidGap: boolean) => {
        const entries: Array<{ id: string; w: number }> = [];
        slots.forEach((slot, idx) => {
          if (slot.hasSpaceBefore) {
            entries.push({ id: `sp-${slot.id}`, w: spaceW });
          }
          const isLetter = idx < doneCount;
          entries.push({
            id: slot.id,
            w: isLetter ? (measured[slot.id]?.w ?? 32) : iconW,
          });
        });
        if (withMidGap) {
          entries.unshift({ id: "sp-mid", w: spaceW });
        }
        return entries;
      };

      const layoutState = (r1Done: number, r2Shown: boolean, r2Done: number) => {
        const map: Record<string, number> = {};
        if (!isMobile) {
          const items = computeRow(ROW1_SLOTS, r1Done, false);
          if (r2Shown) {
            items.push(...computeRow(ROW2_SLOTS, r2Done, true));
          }
          const total = items.reduce((sum, it) => sum + it.w, 0);
          let cursor = -total / 2;
          items.forEach((it) => {
            map[it.id] = cursor + it.w / 2;
            cursor += it.w;
          });
        } else {
          const items1 = computeRow(ROW1_SLOTS, r1Done, false);
          const total1 = items1.reduce((sum, it) => sum + it.w, 0);
          let c1 = -total1 / 2;
          items1.forEach((it) => {
            map[it.id] = c1 + it.w / 2;
            c1 += it.w;
          });
          if (r2Shown) {
            const items2 = computeRow(ROW2_SLOTS, r2Done, false);
            const total2 = items2.reduce((sum, it) => sum + it.w, 0);
            let c2 = -total2 / 2;
            items2.forEach((it) => {
              map[it.id] = c2 + it.w / 2;
              c2 += it.w;
            });
          }
        }
        return map;
      };

      // Pre-set explicit pixel size on each static letter span (no layout reads later!)
      ALL_SLOTS.forEach((slot) => {
        const lEl = letterRefs.current[slot.id];
        const m = measured[slot.id];
        if (lEl && m) {
          lEl.style.width = `${m.w}px`;
          lEl.style.height = `${m.h}px`;
          lEl.style.marginLeft = `${-m.w / 2}px`;
          lEl.style.marginTop = `${-m.h / 2}px`;
          lEl.style.lineHeight = `${m.h}px`;
        }
      });

      const initMap = layoutState(0, false, 0);
      const r1TotalInitW = ROW1_SLOTS.length * iconW;
      const planeStopX = -r1TotalInitW / 2 - (isMobile ? 26 : 44);
      const prevLetterX: Record<string, number> = {};
      const prevIconX: Record<string, number> = {};
      let waveCursor = 0;

      ctx = gsap.context(() => {
        // Initial GPU-only states (transform + opacity)
        ALL_SLOTS.forEach((slot) => {
          const lEl = letterRefs.current[slot.id];
          const iEl = iconRefs.current[slot.id];
          const initY = slot.row === 1 ? row1Y : row2Y;
          const initX = initMap[slot.id] ?? 0;
          prevLetterX[slot.id] = initX;
          prevIconX[slot.id] = initX;

          if (lEl) {
            gsap.set(lEl, {
              x: initX,
              y: initY,
              scale: 0.22,
              scaleY: 0.45,
              rotation: -22,
              opacity: 0,
            });
          }
          if (iEl) {
            gsap.set(iEl, {
              x: initX,
              y: initY,
              scale: 0.2,
              rotation: -18,
              opacity: 0,
            });
          }
        });

        burstPoolRefs.current.forEach((wave) => {
          wave.forEach((piece) => {
            if (piece) gsap.set(piece, { x: 0, y: 0, scale: 0.3, rotation: 0, opacity: 0 });
          });
        });

        gsap.set(planeRef.current, {
          x: -window.innerWidth * 0.56,
          y: row1Y + (isMobile ? 22 : 42),
          rotation: -14,
          scale: 0.85,
          opacity: 0,
        });

        const tl = gsap.timeline({
          onComplete: () => {
            markPreloaderPlayed();
            lockPageScroll(false);
            setPhase("done");
            setHidden(true);
            requestAnimationFrame(() => ScrollTrigger.refresh());
          },
        });
        tlRef.current = tl;

        // ---- 1. PAPER PLANE FLIES IN & STOPS (0.00s -> 0.34s) ----
        tl.to(
          planeRef.current,
          {
            keyframes: [
              {
                x: planeStopX - (isMobile ? 48 : 80),
                y: row1Y + (isMobile ? 6 : 12),
                rotation: -6,
                scale: 1,
                opacity: 1,
                duration: 0.2,
                ease: "power3.out",
              },
              {
                x: planeStopX,
                y: row1Y,
                rotation: 4,
                scale: 1,
                opacity: 1,
                duration: 0.14,
                ease: "expo.out",
              },
            ],
          },
          0
        );

        // ---- 2. ROW 1 ICONS POP IN (0.24s -> 0.44s) ----
        ROW1_SLOTS.forEach((slot, idx) => {
          const iEl = iconRefs.current[slot.id];
          if (!iEl) return;
          tl.to(
            iEl,
            {
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration: 0.16,
              ease: "back.out(2.4)",
            },
            0.24 + idx * 0.03
          );
        });

        tl.to(
          planeRef.current,
          {
            x: planeStopX + 22,
            y: row1Y - 34,
            scale: 0.28,
            rotation: -28,
            opacity: 0,
            duration: 0.16,
            ease: "power3.in",
          },
          0.48
        );

        // Non-overlapping step duration (0.072s < 0.08s stagger!) guarantees zero tween collisions!
        const slideDur = 0.072;
        const morphStagger = 0.08;

        const scheduleMorphStep = (
          slot: CharSlot,
          map: Record<string, number>,
          startTime: number
        ) => {
          const y = slot.row === 1 ? row1Y : row2Y;
          const slotX = map[slot.id] ?? 0;

          // Only tween slots whose X actually changes (avoids unnecessary GSAP/style recalc churn!)
          ALL_SLOTS.forEach((other) => {
            const targetX = map[other.id];
            if (targetX === undefined) return;
            const oL = letterRefs.current[other.id];
            const oI = iconRefs.current[other.id];
            if (oL && Math.abs(targetX - prevLetterX[other.id]) > 0.25) {
              prevLetterX[other.id] = targetX;
              tl.to(oL, { x: targetX, duration: slideDur, ease: "power2.out" }, startTime);
            }
            if (oI && Math.abs(targetX - prevIconX[other.id]) > 0.25) {
              prevIconX[other.id] = targetX;
              tl.to(oI, { x: targetX, duration: slideDur, ease: "power2.out" }, startTime);
            }
          });

          // Icon winds up & breaks apart
          const iEl = iconRefs.current[slot.id];
          if (iEl) {
            tl.to(iEl, { scale: 1.18, rotation: 16, duration: 0.04, ease: "power3.out" }, startTime);
            tl.to(
              iEl,
              { scale: 0.1, rotation: -36, opacity: 0, duration: 0.07, ease: "power3.in" },
              startTime + 0.04
            );
          }

          // Reuse one of 3 rotating burst waves (12 total DOM nodes desktop, 9 mobile!)
          const wavePieces = (burstPoolRefs.current[waveCursor % BURST_WAVES] ?? []).filter(
            Boolean
          ) as HTMLDivElement[];
          waveCursor++;
          const activePieces = isMobile ? wavePieces.slice(0, 3) : wavePieces;
          const spread = isMobile ? 0.68 : 1.0;
          activePieces.forEach((piece, pIdx) => {
            const spec = BURST_SHAPES[pIdx] ?? BURST_SHAPES[0];
            tl.set(
              piece,
              { x: slotX, y, scale: 0.45, rotation: 0, opacity: 1 },
              startTime + 0.03
            );
            tl.to(
              piece,
              {
                x: slotX + spec.dx * spread,
                y: y + spec.dy * spread,
                rotation: spec.r,
                scale: spec.s,
                duration: 0.09,
                ease: "power4.out",
              },
              startTime + 0.03
            );
            tl.to(
              piece,
              {
                x: slotX,
                y,
                scale: 0.15,
                rotation: spec.r * 1.4,
                opacity: 0,
                duration: 0.08,
                ease: "power3.in",
              },
              startTime + 0.11
            );
          });

          // Letter snaps in (scale/scaleY/rotation + opacity — zero layout props!)
          const lEl = letterRefs.current[slot.id];
          if (lEl) {
            tl.to(
              lEl,
              {
                opacity: 1,
                scale: 1,
                scaleY: 1,
                rotation: 0,
                duration: 0.15,
                ease: "back.out(2.3)",
              },
              startTime + 0.08
            );
          }
        };

        // ---- 3. ROW 1 -> "Design" (0.48s -> 0.88s) ----
        const r1Start = 0.48;
        ROW1_SLOTS.forEach((slot, idx) => {
          const map = layoutState(idx + 1, false, 0);
          scheduleMorphStep(slot, map, r1Start + idx * morphStagger);
        });

        // ---- 4. ROW 2 OPENS & MORPHS -> "in Motion" (1.02s -> 1.78s) ----
        const r2OpenAt = 1.02;
        const r2InitMap = layoutState(6, true, 0);

        // Slide "Design" left smoothly on desktop to center combined row
        ROW1_SLOTS.forEach((slot) => {
          const lEl = letterRefs.current[slot.id];
          const tx = r2InitMap[slot.id];
          if (lEl && tx !== undefined && Math.abs(tx - prevLetterX[slot.id]) > 0.25) {
            prevLetterX[slot.id] = tx;
            tl.to(lEl, { x: tx, duration: 0.16, ease: "expo.out" }, r2OpenAt);
          }
        });

        // Pop in Row 2 icons at their exact slots
        ROW2_SLOTS.forEach((slot, idx) => {
          const iEl = iconRefs.current[slot.id];
          const lEl = letterRefs.current[slot.id];
          const tx = r2InitMap[slot.id] ?? 0;
          prevLetterX[slot.id] = tx;
          prevIconX[slot.id] = tx;
          if (lEl) tl.set(lEl, { x: tx, y: row2Y }, r2OpenAt);
          if (iEl) {
            tl.set(iEl, { x: tx, y: row2Y }, r2OpenAt);
            tl.to(
              iEl,
              {
                opacity: 1,
                scale: 1,
                rotation: 0,
                duration: 0.14,
                ease: "back.out(2.3)",
              },
              r2OpenAt + 0.03 + idx * 0.02
            );
          }
        });

        const r2Start = 1.22;
        ROW2_SLOTS.forEach((slot, idx) => {
          const map = layoutState(6, true, idx + 1);
          scheduleMorphStep(slot, map, r2Start + idx * morphStagger);
        });

        // Final exact sub-pixel lock onto measured Hero <h1> coordinates
        const snapAt = r2Start + (ROW2_SLOTS.length - 1) * morphStagger + 0.1;
        ALL_SLOTS.forEach((slot) => {
          const lEl = letterRefs.current[slot.id];
          const m = measured[slot.id];
          if (lEl && m) {
            tl.to(
              lEl,
              { x: m.cx, y: m.cy, duration: 0.12, ease: "power3.out" },
              snapAt
            );
          }
        });

        // ---- 5. HOLD 0.2s, THEN DISSOLVE SEAMLESSLY (~2.5s TOTAL!) ----
        const holdEnd = snapAt + 0.12 + 0.2;
        tl.call(
          () => {
            markPreloaderPlayed();
            setPhase("revealing");
            if (stageRef.current) {
              gsap.set(stageRef.current, { opacity: 0 });
            }
          },
          [],
          holdEnd
        );

        tl.to(
          bgRef.current,
          {
            opacity: 0,
            duration: 0.3,
            ease: "power3.out",
          },
          holdEnd
        );
      }, overlayRef);
    };

    start();

    return () => {
      cancelled = true;
      tlRef.current?.kill();
      tlRef.current = null;
      ctx?.revert();
    };
  }, [mounted, hidden, isMobile, setPhase, markPreloaderPlayed]);

  if (hidden) return null;

  const iconSize = isMobile ? 28 : 50;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading Nikhil Raut portfolio"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    >
      {/* Off-white preloader curtain */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-[#F7F7F5] will-change-[opacity]"
        aria-hidden="true"
      />

      {/* Hidden reference layout matching Hero <h1> pixel-for-pixel for one-shot measurement */}
      <div
        className="pointer-events-none fixed inset-0 flex items-center justify-center px-6 pb-[6vh] opacity-0"
        aria-hidden="true"
      >
        <div
          ref={measureWrapRef}
          className={`${HERO_TITLE_CLASSES} flex flex-col items-center justify-center md:flex-row md:flex-nowrap text-center`}
        >
          <span className="flex flex-nowrap items-center justify-center">
            {ROW1_SLOTS.map((slot) => (
              <span
                key={`m-${slot.id}`}
                ref={(el) => {
                  measureRefs.current[slot.id] = el;
                }}
                className="inline-block"
              >
                {slot.char}
              </span>
            ))}
          </span>
          <span
            ref={measureSpaceRef}
            className="hidden md:inline-block whitespace-pre"
          >
            {" "}
          </span>
          <span className="flex flex-nowrap items-center justify-center">
            {ROW2_SLOTS.slice(0, 2).map((slot) => (
              <span
                key={`m-${slot.id}`}
                ref={(el) => {
                  measureRefs.current[slot.id] = el;
                }}
                className="inline-block"
              >
                {slot.char}
              </span>
            ))}
            <span className="inline-block whitespace-pre">{" "}</span>
            {ROW2_SLOTS.slice(2).map((slot) => (
              <span
                key={`m-${slot.id}`}
                ref={(el) => {
                  measureRefs.current[slot.id] = el;
                }}
                className="inline-block"
              >
                {slot.char}
              </span>
            ))}
          </span>
        </div>
      </div>

      {/* Pure GPU transform/opacity stage */}
      <div
        ref={stageRef}
        className="pointer-events-none relative z-10 flex h-full w-full items-center justify-center px-6 pb-[6vh] will-change-[opacity]"
      >
        <div className="relative h-0 w-0">
          {/* Paper plane */}
          <div
            ref={planeRef}
            className="pointer-events-none absolute left-0 top-0 opacity-0 will-change-transform"
            style={{
              width: isMobile ? 40 : 56,
              height: isMobile ? 40 : 56,
              marginLeft: isMobile ? -20 : -28,
              marginTop: isMobile ? -20 : -28,
            }}
          >
            <PreloaderPlane className="h-full w-full" />
          </div>

          {/* Flat SVG design icons (black & #FFC914) */}
          {ALL_SLOTS.map((slot) => (
            <div
              key={`icon-${slot.id}`}
              ref={(el) => {
                iconRefs.current[slot.id] = el;
              }}
              className="pointer-events-none absolute left-0 top-0 opacity-0"
              style={{
                width: iconSize,
                height: iconSize,
                marginLeft: -iconSize / 2,
                marginTop: -iconSize / 2,
              }}
            >
              <FlatDesignIcon kind={slot.icon} />
            </div>
          ))}

          {/* Pooled burst shape pieces (3 rotating waves -> 12 nodes desktop / 9 mobile) */}
          {Array.from({ length: BURST_WAVES }).map((_, waveIdx) => (
            <React.Fragment key={`wave-${waveIdx}`}>
              {BURST_SHAPES.map((shape, pIdx) => (
                <div
                  key={`wave-${waveIdx}-p-${pIdx}`}
                  ref={(el) => {
                    if (!burstPoolRefs.current[waveIdx]) {
                      burstPoolRefs.current[waveIdx] = [];
                    }
                    burstPoolRefs.current[waveIdx][pIdx] = el;
                  }}
                  className="pointer-events-none absolute left-0 top-0 flex h-4 w-6 items-center justify-center opacity-0"
                  style={{ marginLeft: -12, marginTop: -8 }}
                  aria-hidden="true"
                >
                  {shape.kind === "dot" && (
                    <span
                      className="block h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3"
                      style={{ backgroundColor: shape.color }}
                    />
                  )}
                  {shape.kind === "bar" && (
                    <span
                      className="block h-1.5 w-5 rounded-full sm:h-2 sm:w-6"
                      style={{ backgroundColor: shape.color }}
                    />
                  )}
                  {shape.kind === "tri" && (
                    <svg viewBox="0 0 16 16" className="h-3 w-3 sm:h-3.5 sm:w-3.5" fill="none">
                      <polygon points="8,1 15,14 1,14" fill={shape.color} />
                    </svg>
                  )}
                </div>
              ))}
            </React.Fragment>
          ))}

          {/* Static-sized letter spans animated strictly with transform + opacity */}
          {ALL_SLOTS.map((slot) => (
            <span
              key={`letter-${slot.id}`}
              ref={(el) => {
                letterRefs.current[slot.id] = el;
              }}
              className={`pointer-events-none absolute left-0 top-0 text-center opacity-0 ${HERO_TITLE_CLASSES}`}
            >
              {slot.char}
            </span>
          ))}
        </div>
      </div>

      {/* Accessible Skip button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-6 right-6 z-[110] rounded-full border border-black/12 bg-white/92 px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#17181C] shadow-[0_8px_22px_rgba(23,24,28,0.08)] transition-transform duration-200 hover:scale-[1.04] hover:bg-[#FFC914] active:scale-[0.97]"
      >
        Skip
      </button>
    </div>
  );
}
