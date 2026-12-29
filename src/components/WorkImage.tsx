"use client";

import React, { useEffect, useRef, useState } from "react";

interface WorkImageProps {
  src: string;
  alt: string;
  accent?: string;
  fallbackLabel?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/**
 * Reusable portfolio image wrapper with GPU-only shimmer skeleton loader,
 * cached-image instant detection, and crisp color-block fallback.
 */
export function WorkImage({
  src,
  alt,
  accent = "#FFC914",
  fallbackLabel = "Artwork",
  className = "",
  imgClassName = "",
  priority = false,
}: WorkImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setErrored(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-[#EAEAE6] ${className}`}>
      {!loaded && !errored && (
        <div
          className="skeleton-shimmer absolute inset-0 z-10"
          aria-hidden="true"
        />
      )}

      {errored ? (
        <div
          className="flex h-full w-full items-end p-6"
          style={{ backgroundColor: accent }}
        >
          <span className="rounded-full bg-white/90 px-4 py-1.5 text-sm font-bold text-[#17181C]">
            {fallbackLabel}
          </span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-[transform,opacity] duration-500 ease-out ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
