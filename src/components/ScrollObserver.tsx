"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const getTargets = () => {
      const explicit = Array.from(document.querySelectorAll<HTMLElement>(".reveal-init"));
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main section, main > div > section, main > div > div")
      ).filter((el, idx) => {
        // Never hide the first above-the-fold hero section
        if (idx === 0) return false;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85) return false;
        return el.offsetHeight > 140;
      });
      return Array.from(new Set([...explicit, ...sections]));
    };

    if (prefersReduced) {
      document.querySelectorAll(".reveal-init, .reveal-section").forEach((el) => {
        el.classList.add("reveal-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.06,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    const attach = () => {
      const targets = getTargets();
      targets.forEach((el) => {
        if (!el.classList.contains("reveal-visible")) {
          if (!el.classList.contains("reveal-init")) {
            el.classList.add("reveal-section");
          }
          observer.observe(el);
        }
      });
    };

    // Slight defer so initial hero paint is never blocked
    const rafId = requestAnimationFrame(attach);

    const mutationObserver = new MutationObserver(() => {
      document.querySelectorAll<HTMLElement>(".reveal-init:not(.reveal-visible)").forEach((el) => {
        observer.observe(el);
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    // Safety fallback: never leave anything hidden after scroll settles
    const safetyTimer = setTimeout(() => {
      document.querySelectorAll(".reveal-init, .reveal-section").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add("reveal-visible");
        }
      });
    }, 1200);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(safetyTimer);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
