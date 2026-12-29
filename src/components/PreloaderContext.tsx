"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";

export type PreloaderPhase = "playing" | "revealing" | "done";

interface PreloaderContextValue {
  phase: PreloaderPhase;
  setPhase: (phase: PreloaderPhase) => void;
  /** True only after the preloader finishes (or is skipped / non-home route). */
  contentReady: boolean;
  shouldSkipPreloader: () => boolean;
  markPreloaderPlayed: () => void;
}

const PreloaderContext = createContext<PreloaderContextValue>({
  phase: "done",
  setPhase: () => {},
  contentReady: true,
  shouldSkipPreloader: () => false,
  markPreloaderPlayed: () => {},
});

/**
 * Tracks preloader playback strictly in memory (no sessionStorage):
 * - On initial SSR/load of "/", phase starts as "playing" so below-the-fold sections,
 *   3D scene, ScrollTrigger, Lenis, and card images are NOT emitted or loaded until done.
 * - Client-side SPA navigation inside the site keeps this provider mounted -> skips preloader.
 * - Browser reload resets this provider -> plays preloader again.
 */
export function PreloaderProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [phase, setPhase] = useState<PreloaderPhase>(isHome ? "playing" : "done");
  const playedRef = useRef(false);
  const initialPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (initialPathRef.current === null) {
      initialPathRef.current = pathname;
      if (pathname !== "/") {
        playedRef.current = true;
      }
      return;
    }
    if (pathname !== initialPathRef.current) {
      playedRef.current = true;
    }
  }, [pathname]);

  const shouldSkipPreloader = useCallback(() => playedRef.current, []);
  const markPreloaderPlayed = useCallback(() => {
    playedRef.current = true;
  }, []);

  const contentReady = !isHome || phase === "done";

  const value = useMemo(
    () => ({
      phase,
      setPhase,
      contentReady,
      shouldSkipPreloader,
      markPreloaderPlayed,
    }),
    [phase, contentReady, shouldSkipPreloader, markPreloaderPlayed]
  );

  return (
    <PreloaderContext.Provider value={value}>
      {children}
    </PreloaderContext.Provider>
  );
}

export function usePreloader() {
  return useContext(PreloaderContext);
}
