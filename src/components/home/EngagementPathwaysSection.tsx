"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PATHWAYS = [
  {
    kicker: "FOR FOUNDERS & SAAS STARTUPS",
    kickerColor: "text-[#2563EB]",
    frameBg: "linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%)",
    bulletColor: "bg-[#2563EB]",
    title: "Launch your MVP or scale your multi-tenant SaaS faster.",
    offerings: [
      "Direct principal architects & full-stack engineers in 14-day sprints",
      "Multi-tenant PostgreSQL RLS, Stripe/Razorpay billing & AI copilots",
      "Cross-platform React Native & Flutter apps with 60 FPS native UX",
      "100% source code, GitHub repo & cloud IP transferred from Day 1",
    ],
    ctaLabel: "Scope Your Product Roadmap",
    ctaHref: "/contact",
    ctaColor: "text-[#2563EB] hover:text-[#1D4ED8]",
  },
  {
    kicker: "FOR ENTERPRISES, HOSPITALS & DISTRIBUTORS",
    kickerColor: "text-[#059669]",
    frameBg: "linear-gradient(135deg, #D1FAE5 0%, #ECFDF5 100%)",
    bulletColor: "bg-[#10B981]",
    title: "Replace rigid software with custom ERP, HMIS & AI automation.",
    offerings: [
      "Custom ERP & supply chain suites with zero per-seat licence fees",
      "ABDM & HIPAA-ready Hospital Management (OPD, IPD, EHR, Lab, Pharmacy)",
      "Custom CRM with native WhatsApp Business API & automated PDF quotes",
      "Zero-downtime database migrations, SOC 2 hardening & 24/7 hypercare",
    ],
    ctaLabel: "Book an Architecture Review",
    ctaHref: "/contact",
    ctaColor: "text-[#059669] hover:text-[#047857]",
  },
];

export default function EngagementPathwaysSection() {
  return (
    <section id="how-we-work" className="relative bg-white overflow-hidden scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="text-center max-w-[760px] mx-auto mb-12 sm:mb-14">
          <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-3">
            BUILT FOR YOUR STAGE
          </div>
          <h2
            className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] font-semibold text-[#111827] mb-3.5"
            style={{ color: "#111827" }}
          >
            How Businesses Partner with Divanex
          </h2>
          <p className="text-[15.5px] sm:text-[16.5px] text-[#4B5563]">
            Whether launching a funded SaaS product or modernizing multi-branch operations—same
            engineering rigor, zero handoffs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {PATHWAYS.map((p) => (
            <div
              key={p.kicker}
              className="rounded-[24px] p-2.5 sm:p-3 shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
              style={{ background: p.frameBg }}
            >
              <div className="bg-white rounded-[18px] p-7 sm:p-9 h-full flex flex-col justify-between border border-black/[0.04]">
                <div>
                  <div
                    className={`text-[11.5px] font-semibold uppercase tracking-[0.16em] mb-3 ${p.kickerColor}`}
                  >
                    {p.kicker}
                  </div>
                  <h3
                    className="text-[24px] sm:text-[26px] leading-[1.28] font-semibold text-[#111827] mb-6"
                    style={{ color: "#111827" }}
                  >
                    {p.title}
                  </h3>

                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-3.5">
                    WHAT YOU GET:
                  </div>
                  <ul className="space-y-3 mb-8">
                    {p.offerings.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[14.5px] text-[#374151] leading-relaxed"
                      >
                        <span
                          className={`w-2 h-2 rotate-45 mt-2 shrink-0 ${p.bulletColor}`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#F3F4F6]">
                  <Link
                    href={p.ctaHref}
                    className={`group inline-flex items-center gap-2 text-[15px] font-semibold transition-colors ${p.ctaColor}`}
                  >
                    <span>{p.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
