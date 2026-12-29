"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_NOTES } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function ProcessStickySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const noteRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const notes = noteRefs.current.filter(Boolean) as HTMLElement[];

      if (prefersReduced) {
        notes.forEach((note, i) => {
          gsap.set(note, {
            opacity: 1,
            y: 0,
            rotate: PROCESS_NOTES[i]?.rotate ?? 0,
          });
        });
        return;
      }

      notes.forEach((note, i) => {
        const target = PROCESS_NOTES[i];
        gsap.fromTo(
          note,
          {
            opacity: 0,
            y: 96,
            rotate: target.rotate * 2.1,
            scale: 0.94,
          },
          {
            opacity: 1,
            y: 0,
            rotate: target.rotate,
            scale: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: note,
              start: "top 92%",
              end: "top 58%",
              scrub: 0.65,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-label="How Nikhil Raut works"
      className="relative w-full bg-[#F7F7F5] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#17181C] shadow-[0_6px_18px_rgba(23,24,28,0.04)]">
            <span className="h-2 w-2 rounded-full bg-[#FFC914]" />
            <span>The Process</span>
          </div>

          <h2 className="text-[clamp(2.35rem,5.8vw,4.9rem)] font-bold leading-[1.0] tracking-[-0.04em] text-[#17181C]">
            The work speaks.
            <br />
            <span className="text-[#8E919A]">Here&apos;s how I work.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-base sm:text-lg text-[#6E717A]">
            No fluff, no filler testimonials — just a focused four-step rhythm
            from the first question to the final launch.
          </p>
        </div>

        {/* Four Rising Sticky Notes */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 items-start">
          {PROCESS_NOTES.map((note, idx) => (
            <article
              key={note.step}
              ref={(el) => {
                noteRefs.current[idx] = el;
              }}
              className="group relative flex min-h-[290px] flex-col justify-between rounded-[28px] border border-black/8 p-7 shadow-[0_22px_50px_rgba(23,24,28,0.11)] transition-transform duration-300 ease-out hover:-translate-y-3 hover:scale-[1.03] hover:!rotate-0 will-change-transform"
              style={{
                backgroundColor: note.bg,
                color: note.ink,
                marginTop: idx % 2 === 1 ? "24px" : "0px",
              }}
            >
              {/* Tactile masking-tape strip */}
              <div
                className="pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-sm bg-white/65 border border-black/5 shadow-sm"
                aria-hidden="true"
              />

              <div>
                <span
                  className="inline-flex h-9 w-12 items-center justify-center rounded-full text-xs font-bold tracking-[0.08em]"
                  style={{
                    backgroundColor: note.badgeBg,
                    color: note.badgeInk,
                  }}
                >
                  {note.step}
                </span>

                <h3 className="mt-6 text-3xl font-bold tracking-[-0.035em]">
                  {note.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed opacity-85">
                  {note.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between pt-4 border-t border-current/12 text-xs font-semibold uppercase tracking-[0.12em] opacity-65">
                <span>Step {note.step}</span>
                <span>→</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
