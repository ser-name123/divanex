"use client";

import Link from "next/link";
import { processSteps } from "@/data/process";
import { usePageContent } from "@/context/SiteContentContext";
import { Icon } from "@/lib/iconRegistry";
import { CheckCircle2, ArrowRight, Clock } from "lucide-react";

const STEP_COLORS = ["#2563EB", "#7C3AED", "#059669", "#EA580C", "#0284C7"];

export default function ProcessFlow() {
  const pageContent = usePageContent();
  const steps =
    pageContent.processSteps && pageContent.processSteps.length > 0
      ? pageContent.processSteps
      : processSteps;

  return (
    <div id="process" className="relative bg-[#F8FAFF] border-b border-[#E5E7EB] scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Centered Header */}
        <div className="text-center max-w-[820px] mx-auto mb-12 sm:mb-14">
          <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
            HOW THE WORK RUNS • TYPICAL MVP DELIVERY FRAMEWORK
          </div>
          <h2
            className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.16] text-[#111827] mb-3.5"
            style={{ color: "#111827" }}
          >
            Five Phases, From First Call to Live and Handed Over
          </h2>
          <p className="text-[15.5px] text-[#4B5563] leading-relaxed">
            Every fortnight you get something you can open and click through on a staging URL, plus
            the test results behind it. Complex ERPs, healthcare platforms, and marketplaces scale
            cleanly across dedicated multi-sprint roadmaps.
          </p>
        </div>

        {/* 5-Step Vertical/Grid Editorial Pipeline */}
        <div className="space-y-5">
          {steps.map((step, idx) => {
            const accent = STEP_COLORS[idx % STEP_COLORS.length];
            return (
              <div
                key={step.stepNumber}
                className="rounded-[22px] bg-white border border-[#E5E7EB] hover:border-[#BFDBFE] p-6 sm:p-8 shadow-[0_6px_24px_rgba(15,23,42,0.03)] transition-all grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                {/* Step Badge & Duration */}
                <div className="lg:col-span-3 flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-2xl text-white font-mono text-[18px] font-semibold flex items-center justify-center shrink-0 shadow-md"
                    style={{ backgroundColor: accent }}
                  >
                    {step.stepNumber}
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-[#2563EB]">
                      <Clock className="w-3.5 h-3.5" />
                      {step.duration}
                    </span>
                    <div className="text-[13px] font-medium text-[#6B7280] mt-0.5 flex items-center gap-1.5">
                      {step.icon && <Icon name={step.icon} className="w-3.5 h-3.5 text-[#4B5563]" />}
                      <span>{step.hindiSummary}</span>
                    </div>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="lg:col-span-5">
                  <h3
                    className="text-[20px] sm:text-[22px] text-[#111827] mb-2"
                    style={{ color: "#111827" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-[#4B5563] leading-relaxed">{step.description}</p>
                </div>

                {/* Deliverables */}
                <div className="lg:col-span-4 rounded-2xl bg-[#F8FAFF] border border-[#E0E7FF] p-4 space-y-2">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-1">
                    PHASE DELIVERABLES
                  </div>
                  {step.deliverables.map((d) => (
                    <div
                      key={d}
                      className="flex items-start gap-2 text-[13px] text-[#1F2937] font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-semibold shadow-[0_8px_24px_rgba(37,99,235,0.28)] transition-all"
          >
            <span>Start Your 14-Day Discovery Sprint</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
