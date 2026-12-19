"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function WebsitePreloader() {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  // Starts hidden on purpose: the server HTML and the first client paint carry
  // the real page, so the hero is the Largest Contentful Paint instead of this
  // overlay. The intro then plays once per browser session, mounted after
  // hydration, as a flourish over content that has already painted.
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem("divanex:intro-shown") === "1";
    } catch {
      // Private mode or storage disabled: just skip the intro quietly.
      alreadyShown = true;
    }
    if (alreadyShown) return;
    try {
      sessionStorage.setItem("divanex:intro-shown", "1");
    } catch {
      /* ignore */
    }

    setProgress(0);
    setIsDone(false);
    setShouldRender(true);

    const duration = 420;
    const startTime = performance.now();

    let animationFrameId: number;

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - rawProgress, 3);
      const currentVal = Math.round(easeProgress * 100);

      setProgress(currentVal);

      if (rawProgress < 1) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            setShouldRender(false);
          }, 550);
        }, 100);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    const safetyTimer = setTimeout(() => {
      setProgress(100);
      setIsDone(true);
      setTimeout(() => setShouldRender(false), 200);
    }, duration + 400);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(safetyTimer);
    };
  }, []);

  const handleSkip = () => {
    setProgress(100);
    setIsDone(true);
    setTimeout(() => setShouldRender(false), 180);
  };

  if (!shouldRender) return null;

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-[999999] flex items-center justify-center bg-[#050B1E] text-white select-none cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        isDone
          ? "opacity-0 pointer-events-none scale-105 blur-md"
          : "opacity-100 scale-100 blur-0"
      }`}
      style={{
        clipPath: isDone ? "circle(0% at 50% 50%)" : "circle(150% at 50% 50%)",
        transition:
          "clip-path 0.7s cubic-bezier(0.85, 0, 0.15, 1), opacity 0.55s ease, transform 0.65s cubic-bezier(0.85, 0, 0.15, 1), filter 0.5s ease",
      }}
    >
      {/* Cosmic Navy Aurora & Dot Grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 50% 38%, rgba(37, 99, 235, 0.34), transparent 70%), radial-gradient(ellipse 40% 40% at 25% 70%, rgba(124, 58, 237, 0.22), transparent 65%), radial-gradient(ellipse 40% 40% at 78% 65%, rgba(16, 185, 129, 0.16), transparent 65%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />
      </div>

      {/* Center Display */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 max-w-sm w-full">
        {/* 1. Kinetic SVG Ring + White Logo Capsule */}
        <div className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
          <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-[#2563EB]/30 via-[#7C3AED]/25 to-[#10B981]/25 blur-xl opacity-90 animate-pulse" />

          <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 160 160">
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="3.5"
              fill="transparent"
            />
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="url(#divanex-loader-grad)"
              strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-[stroke-dashoffset] duration-75 ease-out"
              style={{
                filter: "drop-shadow(0 0 12px rgba(59, 130, 246, 0.6))",
              }}
            />
            <defs>
              <linearGradient id="divanex-loader-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
          </svg>

          {/* Crisp White Glass Capsule for the Divanex Emblem */}
          <div className="absolute inset-7 rounded-full bg-white border border-white/25 p-5 flex items-center justify-center shadow-[0_14px_40px_rgba(37,99,235,0.35)]">
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
              <Image
                src="/brand-logo-icon.png"
                alt="Divanex Emblem"
                width={64}
                height={64}
                className="w-full h-full object-contain"
                priority
              />
            </div>
          </div>
        </div>

        {/* 2. Brand Title & Tagline */}
        <div className="mt-7 flex flex-col items-center text-center space-y-1.5">
          <div className="text-[22px] sm:text-[26px] font-medium tracking-[0.22em] text-white uppercase">
            DIV<span className="text-[#60A5FA]">A</span>NEX
          </div>
          <p className="text-[11px] font-mono tracking-[0.2em] text-[#93C5FD] uppercase">
            AI-Native Software Engineering
          </p>
        </div>

        {/* 3. Sleek Numeric Counter */}
        <div className="mt-6 flex items-baseline font-mono">
          <span className="text-4xl sm:text-5xl font-normal tracking-tight text-white">
            {progress}
          </span>
          <span className="ml-1 text-base sm:text-lg font-medium text-[#34D399]">%</span>
        </div>

        {/* 4. Glowing Royal Blue → Emerald Progress Bar */}
        <div className="mt-4 w-52 h-[3px] bg-white/10 rounded-full overflow-hidden relative">
          <div
            className="h-full bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#10B981] rounded-full transition-all duration-75 shadow-[0_0_12px_rgba(59,130,246,0.65)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="mt-6 text-[10px] font-mono tracking-widest text-[#94A3B8] uppercase opacity-75">
          Click anywhere to skip
        </span>
      </div>
    </div>
  );
}
