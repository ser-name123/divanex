"use client";

import { ShieldCheck } from "lucide-react";

const STANDARDS = [
  "Google 4.7★ Rating",
  "Clutch.co 4.7★ Verified",
  "Upwork 4.7★ Top Partner",
  "Freelancer & Fiverr 4.7★",
  "GoodFirms Top Rated",
  "TopDevelopers Best Web Dev",
  "SOC 2–Aligned Delivery",
  "ISO 27001 Aligned",
  "HIPAA & ABDM Ready",
  "GDPR Aligned",
  "Day-1 100% IP & Code Transfer",
  "Jaipur HQ • Hong Kong • Dubai • Canada",
];

export default function StandardsMarqueeSection() {
  const doubled = [...STANDARDS, ...STANDARDS];

  return (
    <section className="relative bg-white border-b border-[#E5E7EB] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 shrink-0 pr-5 border-r border-[#E5E7EB]">
          <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111827] whitespace-nowrap">
            GLOBAL ENGINEERING STANDARDS
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="animate-marquee flex items-center">
            {doubled.map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center shrink-0"
              >
                <span className="px-5 text-[13px] font-medium text-[#4B5563] whitespace-nowrap">
                  {item}
                </span>
                <span className="w-px h-3.5 bg-[#D1D5DB]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
