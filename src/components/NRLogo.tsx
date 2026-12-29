import React from "react";

interface NRLogoProps {
  className?: string;
  variant?: "dark" | "light" | "yellow";
}

/**
 * Custom geometric NR monogram for Nikhil Raut.
 * Mirrors the bold, rounded grotesque rhythm of Inter Tight.
 */
export function NRLogo({ className = "h-8 w-8", variant = "dark" }: NRLogoProps) {
  const badgeBg =
    variant === "dark"
      ? "#17181C"
      : variant === "yellow"
        ? "#FFC914"
        : "#FFFFFF";
  const glyphColor =
    variant === "dark"
      ? "#FFFFFF"
      : "#17181C";
  const accentColor = variant === "yellow" ? "#17181C" : "#FFC914";

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill={badgeBg} />
      {/* Bold geometric N */}
      <path
        d="M8.5 28V12.5H12.4L17.6 21.4V12.5H21.2V28H17.4L12.1 18.9V28H8.5Z"
        fill={glyphColor}
      />
      {/* Bold geometric R */}
      <path
        d="M23.5 28V12.5H29.1C32.2 12.5 34.1 14.2 34.1 17.1C34.1 19.2 33 20.8 31.1 21.4L34.4 28H30.2L27.4 22H27.1V28H23.5ZM27.1 19.1H28.7C29.9 19.1 30.5 18.4 30.5 17.3C30.5 16.1 29.9 15.5 28.7 15.5H27.1V19.1Z"
        fill={glyphColor}
      />
      {/* Signature spark dot */}
      <circle cx="33.4" cy="9.4" r="2.2" fill={accentColor} />
    </svg>
  );
}
