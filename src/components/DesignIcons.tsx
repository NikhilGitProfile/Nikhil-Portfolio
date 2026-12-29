import React from "react";

interface IconProps {
  className?: string;
}

/** Custom paper plane used in the Section 1 intro flight */
export function PaperPlaneIcon({ className = "w-14 h-14" }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M56 10L6 29L25.5 36.5L56 10Z"
        fill="#FFC914"
        stroke="#17181C"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M56 10L34 54L25.5 36.5L56 10Z"
        fill="#17181C"
        stroke="#17181C"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 36.5L26 48.5L32.8 41.2"
        fill="#E5E6EA"
        stroke="#17181C"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Pen tool custom SVG icon */
export function PenToolIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#FFC914" />
      <path
        d="M24 11L34 25L29 33H19L14 25L24 11Z"
        fill="#17181C"
      />
      <path
        d="M24 11V24"
        stroke="#FFC914"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="24.5" r="2.8" fill="#FFC914" />
      <rect x="17" y="34" width="14" height="3.5" rx="1.75" fill="#17181C" />
    </svg>
  );
}

/** Palette custom SVG icon */
export function PaletteIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#17181C" />
      <path
        d="M24 11C16.268 11 10 16.82 10 24C10 31.18 16.268 37 24 37C26.4 37 28 35.4 28 33.4C28 32.5 27.6 31.7 27.1 31.1C26.5 30.4 26.2 29.7 26.2 28.9C26.2 27.2 27.6 25.9 29.3 25.9H32.5C35.8 25.9 38 23.8 38 20.8C38 15.3 31.7 11 24 11Z"
        fill="#FFFFFF"
      />
      <circle cx="18" cy="21" r="2.6" fill="#FFC914" />
      <circle cx="24.5" cy="17.5" r="2.6" fill="#FF6B57" />
      <circle cx="31" cy="20.5" r="2.4" fill="#3B82F6" />
      <circle cx="18.5" cy="28.5" r="2.4" fill="#17181C" />
    </svg>
  );
}

/** Monitor custom SVG icon */
export function MonitorIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#FFFFFF" stroke="#E4E5E9" strokeWidth="1.5" />
      <rect x="10" y="12" width="28" height="19" rx="4.5" fill="#17181C" />
      <rect x="13" y="15" width="22" height="13" rx="2.5" fill="#FFC914" />
      <path d="M16.5 23.5L21 19L24.5 22L28.5 17.5L31.5 20.5" stroke="#17181C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 31L19.5 36H28.5L27 31H21Z" fill="#17181C" />
      <rect x="16" y="34.5" width="16" height="2.6" rx="1.3" fill="#17181C" />
    </svg>
  );
}

/** Camera custom SVG icon */
export function CameraIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#3B82F6" />
      <path
        d="M17.5 14H30.5L32.8 17.5H36C37.9 17.5 39.5 19.1 39.5 21V32C39.5 33.9 37.9 35.5 36 35.5H12C10.1 35.5 8.5 33.9 8.5 32V21C8.5 19.1 10.1 17.5 12 17.5H15.2L17.5 14Z"
        fill="#17181C"
      />
      <circle cx="24" cy="26.5" r="6.2" fill="#FFFFFF" />
      <circle cx="24" cy="26.5" r="3.4" fill="#FFC914" />
      <circle cx="33.8" cy="21.6" r="1.6" fill="#FFC914" />
    </svg>
  );
}

/** Small inline process icon inside Section 2 headline */
export function ProcessInlineIcon({ className = "inline-block w-[0.9em] h-[0.9em] align-[-0.1em]" }: IconProps) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect width="44" height="44" rx="13" fill="#FFC914" />
      <path
        d="M14 27L22 13L30 27H14Z"
        fill="#17181C"
        stroke="#17181C"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="29.5" r="3.2" fill="#FFFFFF" stroke="#17181C" strokeWidth="2.2" />
    </svg>
  );
}
