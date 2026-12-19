"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, Quote, CheckCircle2, Globe2, ArrowUpRight } from "lucide-react";
import type { TestimonialItem } from "@/data/testimonials";

const FALLBACK_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "fallback-1",
    name: "Vikram M.",
    role: "Co-Founder & COO",
    company: "Fynito Technologies",
    country: "India / Singapore",
    avatarText: "VM",
    avatarBg: "bg-[#2563EB]",
    rating: 5,
    headline: "Delivered our food delivery & rider dispatch platform ahead of schedule.",
    quote:
      "The Divanex team delivered our on-demand platform exactly as specified. From rider GPS telemetry to automated merchant order dispatch, they handled every sprint milestone with exceptional transparency.",
    projectType: "Mobile & Web App",
    projectName: "Hyperlocal Delivery & Live Telemetry Engine",
    platform: "Upwork",
    metricsAchieved: "Shipped Ahead of Milestone Schedule",
    verifiedBadge: "Verified Client",
  },
  {
    id: "fallback-2",
    name: "Rajesh K.",
    role: "Managing Director",
    company: "OurPG Coliving Spaces",
    country: "India",
    avatarText: "RK",
    avatarBg: "bg-[#10B981]",
    rating: 5,
    headline: "Automated monthly rent invoicing and visual bed occupancy grid.",
    quote:
      "Divanex completely streamlined our multi-property operations. The visual bed matrix eliminated room allocation confusion, and automated WhatsApp AutoPay reminders dramatically reduced follow-up overhead.",
    projectType: "Enterprise SaaS",
    projectName: "Multi-Property Coliving OS & AutoPay",
    platform: "Direct Client",
    metricsAchieved: "Zero Double Bookings • Automated Billing",
    verifiedBadge: "Verified Client",
  },
  {
    id: "fallback-3",
    name: "Sameer M.",
    role: "Founder & CEO",
    company: "Enterprise SaaS Partner",
    country: "United States",
    avatarText: "SM",
    avatarBg: "bg-[#F97316]",
    rating: 5,
    headline: "Embedded engineering squad that felt like our own founding team.",
    quote:
      "Unlike traditional outsourcing shops, Divanex shipped directly inside our repository, modernized our architecture, and transferred 100% of the source code and documentation cleanly.",
    projectType: "AI Automation",
    projectName: "Autonomous AI Workflow Platform",
    platform: "Clutch",
    metricsAchieved: "4.5× Faster Release Cadence",
    verifiedBadge: "Clutch Verified",
  },
];

const RATINGS = [
  { platform: "Clutch.co", score: "4.7/5", reviews: "Verified Partner", color: "text-[#EF4444]" },
  { platform: "Google", score: "4.7/5", reviews: "Public Rating", color: "text-[#2563EB]" },
  { platform: "Upwork & Fiverr", score: "4.7/5", reviews: "53 Client Stories", color: "text-[#10B981]" },
];

export default function ProofOfImpactSection({
  testimonials,
}: {
  testimonials?: TestimonialItem[];
}) {
  const list =
    testimonials && testimonials.length > 0 ? testimonials.slice(0, 4) : FALLBACK_TESTIMONIALS;
  const [activeIndex, setActiveIndex] = useState(0);
  const active = list[activeIndex] ?? list[0];

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #F8FAFF 0%, #FFFFFF 55%, #F9FAFB 100%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Header */}
        <div className="text-center max-w-[740px] mx-auto mb-12">
          <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-3">
            TRUSTED BY INDUSTRY LEADERS
          </div>
          <h2
            className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] font-semibold text-[#111827]"
            style={{ color: "#111827" }}
          >
            Proof of Impact
          </h2>
        </div>

        {/* Tier 1: Top Split White Rounded Card */}
        <div className="bg-white rounded-[24px] border border-[#E5E7EB] shadow-[0_12px_40px_rgba(15,23,42,0.05)] p-6 sm:p-8 lg:p-10 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Proven Track Record Bento Stats */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div>
                <div className="text-[18px] font-semibold text-[#111827] mb-4">
                  Proven Track Record
                </div>

                {/* Full-width top stat tile with subtle pink/blue gradient & wireframe globe */}
                <div
                  className="relative overflow-hidden rounded-2xl border border-[#E0E7FF] p-6 mb-4"
                  style={{
                    background:
                      "linear-gradient(135deg, #EFF6FF 0%, #FDF2F8 100%)",
                  }}
                >
                  <div className="relative z-10">
                    <div className="text-[40px] sm:text-[46px] leading-none font-semibold text-[#111827] tracking-tight">
                      50+
                    </div>
                    <div className="text-[14.5px] font-medium text-[#4B5563] mt-2">
                      Production Projects Delivered (45+ Portfolio Systems)
                    </div>
                  </div>
                  <Globe2
                    aria-hidden="true"
                    className="w-28 h-28 text-[#2563EB]/15 absolute -right-4 -bottom-4 stroke-[1.2]"
                  />
                </div>

                {/* 3-Column Bottom Stat Row */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                  <div className="rounded-2xl bg-[#F0F5FF] border border-[#DBEAFE] p-3 sm:p-4">
                    <div className="text-[22px] sm:text-[30px] font-semibold text-[#111827] leading-none">
                      10+
                    </div>
                    <div className="text-[11px] sm:text-[12.5px] font-medium text-[#4B5563] mt-1.5">
                      Years Senior Exp
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#EFFBF4] border border-[#D1FAE5] p-3 sm:p-4">
                    <div className="text-[22px] sm:text-[30px] font-semibold text-[#111827] leading-none">
                      96%
                    </div>
                    <div className="text-[11px] sm:text-[12.5px] font-medium text-[#4B5563] mt-1.5">
                      Client Return Rate
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#FFF7ED] border border-[#FFEDD5] p-3 sm:p-4">
                    <div className="text-[22px] sm:text-[30px] font-semibold text-[#111827] leading-none">
                      53
                    </div>
                    <div className="text-[11px] sm:text-[12.5px] font-medium text-[#4B5563] mt-1.5">
                      Verified Reviews
                    </div>
                  </div>
                </div>
              </div>

              {/* Review Ratings Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-4 border-t border-[#F3F4F6]">
                {RATINGS.map((r) => (
                  <Link
                    key={r.platform}
                    href="/testimonials"
                    className="rounded-xl border border-[#E5E7EB] hover:border-[#BFDBFE] bg-[#F9FAFB] hover:bg-[#EFF6FF]/60 p-3 transition-colors"
                  >
                    <div className={`text-[13px] font-bold ${r.color}`}>{r.platform}</div>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                      <span className="text-[13.5px] font-semibold text-[#111827]">{r.score}</span>
                    </div>
                    <div className="text-[11px] text-[#6B7280] mt-0.5">{r.reviews}</div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right: Featured Client Spotlight Stage (synced with bottom cards) */}
            <div className="lg:col-span-6 relative rounded-2xl bg-[#071024] text-white overflow-hidden flex flex-col justify-between p-7 sm:p-8 min-h-[340px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 85% 15%, rgba(37,99,235,0.35), transparent 55%), radial-gradient(circle at 15% 85%, rgba(16,185,129,0.2), transparent 55%)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11.5px] font-semibold text-[#93C5FD]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399]" />
                  {active.projectType}
                </span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: active.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" />
                  ))}
                </div>
              </div>

              <div className="relative z-10 my-6">
                <Quote className="w-8 h-8 text-[#3B82F6]/60 mb-3" />
                <p className="text-[17px] sm:text-[19px] leading-[1.6] text-white/95 font-normal">
                  “{active.quote}”
                </p>
                {active.metricsAchieved && (
                  <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#10B981]/15 border border-[#10B981]/30 text-[12.5px] font-semibold text-[#6EE7B7]">
                    <span>Impact:</span>
                    <span>{active.metricsAchieved}</span>
                  </div>
                )}
              </div>

              {/* Dark Caption Bar */}
              <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#2563EB] text-white font-semibold text-[14px] flex items-center justify-center shrink-0">
                    {active.avatarText}
                  </div>
                  <div>
                    <div className="text-[14.5px] font-semibold text-white uppercase tracking-wide">
                      {active.name}
                    </div>
                    <div className="text-[12.5px] text-[#94A3B8]">
                      {active.role} • {active.company}
                    </div>
                  </div>
                </div>
                <Link
                  href="/testimonials"
                  className="text-[12.5px] font-semibold text-[#60A5FA] hover:text-white inline-flex items-center gap-1 shrink-0"
                >
                  All Reviews <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Tier 2: Interactive Testimonial Card Selector Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {list.slice(0, 3).map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left rounded-[18px] bg-white p-6 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "border-2 border-[#2563EB] shadow-[0_12px_32px_rgba(37,99,235,0.12)]"
                    : "border border-[#E5E7EB] hover:border-[#BFDBFE] shadow-[0_4px_16px_rgba(15,23,42,0.03)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[13px] font-bold text-[#111827]">
                      {item.company}
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB]">
                      {item.platform || "Verified"}
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#4B5563] leading-relaxed line-clamp-3">
                    “{item.quote}”
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-[#F3F4F6]">
                  <div className="w-9 h-9 rounded-full bg-[#EFF6FF] text-[#2563EB] font-semibold text-[12px] flex items-center justify-center shrink-0">
                    {item.avatarText}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold text-[#111827] truncate">
                      {item.name}
                    </div>
                    <div className="text-[12px] text-[#6B7280] truncate">{item.role}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
