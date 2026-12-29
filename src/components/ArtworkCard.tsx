"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCardData } from "@/data/portfolio";

interface ArtworkCardProps {
  project: ProjectCardData;
  className?: string;
  showCaption?: boolean;
  priority?: boolean;
}

/**
 * Reusable rounded portfolio card with GPU-only shimmer skeleton loader
 * and crisp hover lift effect.
 */
export function ArtworkCard({
  project,
  className = "",
  showCaption = true,
  priority = false,
}: ArtworkCardProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [project.image]);

  return (
    <article
      className={`group relative overflow-hidden rounded-[26px] border border-black/8 bg-white shadow-[0_18px_40px_rgba(23,24,28,0.12)] transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] ${className}`}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAEAE6]">
        {/* Shimmer skeleton visible until the image finishes loading */}
        {!loaded && !errored && (
          <div
            className="skeleton-shimmer absolute inset-0 z-10"
            aria-hidden="true"
          />
        )}

        {/* Fallback graphic block if image fails to load */}
        {errored ? (
          <div
            className="flex h-full w-full flex-col justify-between p-5 text-[#17181C]"
            style={{ backgroundColor: project.accent }}
          >
            <span className="inline-flex w-fit rounded-full bg-white/80 px-3 py-1 text-xs font-semibold">
              {project.category}
            </span>
            <p className="text-xl font-bold leading-tight text-white mix-blend-difference">
              {project.title}
            </p>
          </div>
        ) : (
          <img
            ref={imgRef}
            src={project.image}
            alt={project.alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`h-full w-full object-cover transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.06] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {showCaption && (
          <>
            {/* Dark bottom scrim animated only via opacity */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#17181C]/80 via-[#17181C]/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-4 opacity-0 translate-y-2 transition-[transform,opacity] duration-300 group-hover:opacity-100 group-hover:translate-y-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFC914]">
                  {project.category}
                </p>
                <p className="text-sm font-bold text-white leading-snug">
                  {project.title}
                </p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFC914] text-[#17181C]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </>
        )}
      </div>
    </article>
  );
}
