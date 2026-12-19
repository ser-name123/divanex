"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { scrollToHash } from "@/lib/scrollToHash";

export default function PageTransitionManager() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isNavigating, setIsNavigating] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stopSettling = scrollToHash();

    if (!stopSettling) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    }

    if (isNavigating) {
      setProgress(100);
      const timer = setTimeout(() => {
        setIsNavigating(false);
        setProgress(0);
      }, 280);
      return () => {
        clearTimeout(timer);
        stopSettling?.();
      };
    }

    return stopSettling ?? undefined;
  }, [pathname, searchParams]);

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      const targetAttr = target.getAttribute("target");

      if (
        href &&
        href.startsWith("/") &&
        !href.startsWith("#") &&
        !href.startsWith("/#") &&
        !href.startsWith("mailto:") &&
        !href.startsWith("tel:") &&
        targetAttr !== "_blank" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.shiftKey &&
        !e.altKey
      ) {
        try {
          const url = new URL(href, window.location.origin);
          if (url.pathname !== window.location.pathname || url.search !== window.location.search) {
            setIsNavigating(true);
            setProgress(35);

            const p1 = setTimeout(() => setProgress(70), 120);
            const p2 = setTimeout(() => setProgress(88), 320);

            return () => {
              clearTimeout(p1);
              clearTimeout(p2);
            };
          }
        } catch {
          // Ignore invalid URLs
        }
      }
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleAnchorClick, { capture: true });
    };
  }, []);

  if (!isNavigating) return null;

  return (
    <>
      {/* 1. Top Royal Blue → Mint Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[999999] pointer-events-none h-[3px] bg-[#050B1E]/20">
        <div
          className="h-full bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#10B981] transition-all duration-300 ease-out shadow-[0_0_12px_rgba(37,99,235,0.6)] relative"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_#3B82F6]" />
        </div>
      </div>

      {/* 2. Cosmic Navy Route Navigation Pill (bottom-left to stay clear of AI chat widget) */}
      <div className="fixed bottom-6 left-6 z-[999998] pointer-events-none">
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-[#050B1E]/95 backdrop-blur-xl border border-white/15 shadow-[0_10px_30px_rgba(5,11,30,0.35)] text-white">
          <div className="relative w-4 h-4 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-[#3B82F6] border-t-transparent animate-spin" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
          </div>
          <div className="flex items-center gap-2 font-mono">
            <span className="text-[10.5px] font-semibold tracking-wider text-white uppercase">
              DIVANEX
            </span>
            <span className="text-[10.5px] text-[#93C5FD]">• Loading...</span>
          </div>
        </div>
      </div>
    </>
  );
}
