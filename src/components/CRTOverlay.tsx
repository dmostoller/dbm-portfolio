"use client";

import { useEffect, useState } from "react";

export default function CRTOverlay() {
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  if (isReducedMotion) return null;

  return (
    <>
      {/* Subtle scanlines overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[9999]"
        style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 1px,
            rgba(0, 0, 0, 0.015) 1px,
            rgba(0, 0, 0, 0.015) 2px
          )`,
          mixBlendMode: "multiply",
        }}
        aria-hidden="true"
      />

      {/* Subtle vignette effect */}
      <div
        className="fixed inset-0 pointer-events-none z-[9998]"
        style={{
          background: `radial-gradient(
            ellipse at center,
            transparent 0%,
            transparent 65%,
            rgba(0, 0, 0, 0.08) 100%
          )`,
        }}
        aria-hidden="true"
      />

      {/* Very subtle screen flicker - imperceptible but adds life */}
      <div
        className="fixed inset-0 pointer-events-none z-[9997] animate-flicker"
        style={{
          background: "transparent",
        }}
        aria-hidden="true"
      />
    </>
  );
}
