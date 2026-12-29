import React from "react";

export type PreloaderIconKind =
  | "camera"
  | "palette"
  | "pen"
  | "monitor"
  | "cursor"
  | "brush";

export const ROW1_ICON_SEQUENCE: PreloaderIconKind[] = [
  "camera",
  "palette",
  "pen",
  "monitor",
  "cursor",
  "brush",
];

// 8 icons corresponding to "i", "n", "M", "o", "t", "i", "o", "n"
export const ROW2_ICON_SEQUENCE: PreloaderIconKind[] = [
  "camera",
  "palette",
  "pen",
  "monitor",
  "cursor",
  "brush",
  "camera",
  "palette",
];

/** Shared exact typography tokens so Preloader and Hero <h1> align pixel-for-pixel */
export const HERO_TITLE_CLASSES =
  "font-bold tracking-[-0.038em] text-[#17181C] select-none " +
  "text-[clamp(2.9rem,12vw,3.9rem)] leading-[1.06] " +
  "md:text-[clamp(3.1rem,6.5vw,5.8rem)] md:leading-[1.02]";

interface IconProps {
  className?: string;
}

/** Flat paper plane in #17181C & #FFC914 */
export function PreloaderPlane({ className = "h-12 w-12" }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top main wing */}
      <path d="M60 6L4 23L25 29L60 6Z" fill="#FFC914" />
      {/* Underwing fold */}
      <path d="M60 6L34 43L25 29L60 6Z" fill="#17181C" />
      {/* Crisp center crease outline */}
      <path
        d="M60 6L4 23L25 29L34 43L60 6ZM25 29L60 6M25 29L24 39L30 33"
        stroke="#17181C"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Flat black & #FFC914 geometric design icon */
export function FlatDesignIcon({
  kind,
  className = "h-full w-full",
}: {
  kind: PreloaderIconKind;
  className?: string;
}) {
  switch (kind) {
    case "camera":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="13" width="40" height="27" rx="6" fill="#17181C" />
          <path d="M16 13L19.5 8H28.5L32 13H16Z" fill="#17181C" />
          <circle cx="24" cy="26.5" r="8.5" fill="#FFC914" />
          <circle cx="24" cy="26.5" r="4.2" fill="#17181C" />
          <rect x="35" y="17.5" width="4.5" height="3.2" rx="1.6" fill="#FFC914" />
        </svg>
      );

    case "palette":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 6C13.5 6 5 13.8 5 23.6C5 33.4 13.5 41.2 24 41.2C27.2 41.2 29.3 39.2 29.3 36.6C29.3 35.3 28.8 34.2 28.1 33.3C27.4 32.5 27.1 31.6 27.1 30.6C27.1 28.3 29 26.5 31.4 26.5H35.6C40.1 26.5 43 23.6 43 19.6C43 12 34.5 6 24 6Z"
            fill="#FFC914"
          />
          <circle cx="16.5" cy="20" r="3.4" fill="#17181C" />
          <circle cx="24" cy="14" r="3.1" fill="#17181C" />
          <circle cx="32.5" cy="18.2" r="2.9" fill="#17181C" />
          <circle cx="17.5" cy="30.5" r="3.4" fill="#17181C" />
        </svg>
      );

    case "pen":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 5L37 25L30.5 35H17.5L11 25L24 5Z" fill="#17181C" />
          <path
            d="M24 5V22"
            stroke="#FFC914"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="3.8" fill="#FFC914" />
          <rect x="15" y="37" width="18" height="5.5" rx="2.75" fill="#FFC914" />
        </svg>
      );

    case "monitor":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="8" width="40" height="27" rx="5.5" fill="#17181C" />
          <rect x="8.5" y="12.5" width="31" height="18" rx="3" fill="#FFC914" />
          <rect x="13" y="17.5" width="14" height="3.2" rx="1.6" fill="#17181C" />
          <rect x="13" y="23" width="22" height="3.2" rx="1.6" fill="#17181C" />
          <path d="M20 35L18.5 41H29.5L28 35H20Z" fill="#17181C" />
          <rect x="14" y="39" width="20" height="3.8" rx="1.9" fill="#17181C" />
        </svg>
      );

    case "cursor":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 6L39 22.5L25.5 26.2L20 39.5L11 6Z"
            fill="#17181C"
          />
          <path
            d="M15.5 12.5L32 22.2L23.2 24.5L19.8 32.5L15.5 12.5Z"
            fill="#FFC914"
          />
          <circle cx="37" cy="11" r="3.5" fill="#FFC914" />
        </svg>
      );

    case "brush":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          {/* Diagonal flat handle */}
          <path
            d="M36.5 6.5C39.2 3.8 43.2 7.8 40.5 10.5L24.5 28.5L19.5 23.5L36.5 6.5Z"
            fill="#17181C"
          />
          {/* Yellow ferrule band */}
          <rect
            x="17"
            y="24"
            width="8.5"
            height="6"
            rx="1.5"
            transform="rotate(-45 17 24)"
            fill="#FFC914"
          />
          {/* Bristle head */}
          <path
            d="M17.5 25.5C12.2 26 8 30.2 7.8 35.8C7.7 38.2 6 39.8 5 40.8C11.2 42.5 18.8 40.2 21.8 34.8C22.8 33 23 30.8 22.2 29.2L17.5 25.5Z"
            fill="#17181C"
          />
          <circle cx="14.5" cy="34.5" r="2.8" fill="#FFC914" />
        </svg>
      );
  }
}
