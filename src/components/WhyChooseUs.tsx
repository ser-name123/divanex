"use client";

import Link from "next/link";
import { whyChoosePillars } from "@/data/whyChooseUs";
import { usePageContent } from "@/context/SiteContentContext";
import { Icon } from "@/lib/iconRegistry";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

const TINTS = [
  { bg: "bg-[#EFF6FF]", text: "text-[#2563EB]", border: "border-[#DBEAFE]" },
  { bg: "bg-[#EFFBF4]", text: "text-[#059669]", border: "border-[#D1FAE5]" },
  { bg: "bg-[#FFF7ED]", text: "text-[#EA580C]", border: "border-[#FFEDD5]" },
  { bg: "bg-[#F5F3FF]", text: "text-[#7C3AED]", border: "border-[#EDE9FE]" },
];

export default function WhyChooseUs() {
  const pageContent = usePageContent();
  const pillars =
    pageContent.whyUsPillars && pageContent.whyUsPillars.length > 0
      ? pageContent.whyUsPillars
      : whyChoosePillars;

  return (
    <div id="why-us" className="relative bg-white scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Centered Header */}
        <div className="text-center max-w-[780px] mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>REAL PROOF • WHY COMPANIES CHOOSE DIVANEX</span>
          </div>
          <h2
            className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.16] text-[#111827] mb-3.5"
            style={{ color: "#111827" }}
          >
            Why Companies Choose Divanex
          </h2>
          <p className="text-[15.5px] sm:text-[16.5px] text-[#4B5563] leading-relaxed">
            Real engineering experience, verifiable weekly milestones, and 100% Day-1 intellectual
            property protection—without agency bloat or junior handoffs.
          </p>
        </div>

        {/* 3-Column Editorial Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const tint = TINTS[idx % TINTS.length];
            return (
              <div
                key={pillar.id}
                className="group rounded-[20px] bg-white border border-[#E5E7EB] hover:border-[#BFDBFE] p-6 sm:p-7 shadow-[0_6px_24px_rgba(15,23,42,0.03)] hover:shadow-[0_16px_40px_rgba(37,99,235,0.10)] transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${tint.bg} ${tint.border} ${tint.text}`}
                    >
                      <Icon name={pillar.iconName} className="w-5 h-5" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full border text-[11px] font-semibold ${tint.bg} ${tint.border} ${tint.text}`}
                    >
                      {pillar.metrics}
                    </span>
                  </div>

                  <h3
                    className="text-[19.5px] text-[#111827] mb-1.5"
                    style={{ color: "#111827" }}
                  >
                    {pillar.title}
                  </h3>
                  <div className="text-[13px] font-medium text-[#6B7280] mb-3.5">
                    {pillar.subtitle}
                  </div>
                  <p className="text-[13.5px] text-[#4B5563] leading-[1.68]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F3F4F6] flex items-center gap-2 text-[12px] font-medium text-[#059669]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{pillar.badge}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Dark Highlight Banner */}
        <div className="mt-12 rounded-[22px] bg-[#050B1E] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_18px_50px_rgba(5,11,30,0.18)]">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#93C5FD] mb-1.5">
              SENIOR ENGINEERS • DIRECT ACCESS • ZERO MIDDLEMAN OVERHEAD
            </div>
            <div className="text-[20px] sm:text-[24px] font-normal text-white">
              Ready to work directly with a senior Divanex engineering pod?
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold transition-all"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/18 border border-white/20 text-white text-[14px] font-medium transition-all"
            >
              <span>View Case Studies</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
