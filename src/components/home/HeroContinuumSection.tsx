"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Sparkles, Cpu, ShieldCheck, Layers } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export default function HeroContinuumSection() {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Upper White Hero Zone */}
      <div className="pt-24 sm:pt-32 lg:pt-36 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-[1320px] mx-auto text-center relative z-10">
        <div className="anim-fade-up text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#2563EB] mb-3.5 sm:mb-4">
          CUSTOM SOFTWARE, AI SYSTEMS &amp; CLOUD PLATFORMS • JAIPUR HQ → WORLDWIDE
        </div>
        <h1 className="anim-fade-up-d1 text-[28px] sm:text-[44px] lg:text-[56px] leading-[1.14] tracking-[-0.025em] text-[#111827] font-normal max-w-[940px] mx-auto">
          Custom Software, AI &amp; SaaS Solutions
          <br className="hidden sm:inline" /> Built for Growing Businesses
        </h1>
      </div>

      {/* Lower Cosmic Midnight-Blue Zone with Inverted White Trust Cutout Tab */}
      <div
        id="divanex-core"
        className="relative bg-[#050B1E] text-white overflow-hidden scroll-mt-20"
      >
        {/* Cosmic Aurora & Particle Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 anim-aurora-drift"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 10%, rgba(37, 99, 235, 0.34), transparent 70%), radial-gradient(ellipse 45% 40% at 20% 65%, rgba(124, 58, 237, 0.22), transparent 65%), radial-gradient(ellipse 45% 40% at 82% 60%, rgba(16, 185, 129, 0.14), transparent 65%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        {/* Inverted White Trust Cutout Tab protruding from top */}
        <div className="relative z-20 flex justify-center px-4">
          <div className="relative bg-white rounded-b-[28px] px-6 sm:px-10 pt-2 pb-5 shadow-[0_14px_40px_rgba(0,0,0,0.28)] border-x border-b border-[#E5E7EB]/80 max-w-full">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B7280] text-center mb-3">
              DIVANEX ENGINEERING GUARANTEES
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              {/* 100% Code & IP Ownership Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#111827] text-white text-[12px] font-semibold shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#34D399]" />
                <span>100% IP &amp; Code Ownership</span>
                <span className="text-[10px] font-normal text-[#9CA3AF] border-l border-white/20 pl-2">
                  Zero Lock-In
                </span>
              </div>

              <span className="hidden sm:block w-px h-6 bg-[#E5E7EB]" />

              {/* Verified Client Ratings Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FFF5EB] border border-[#FED7AA] text-[#111827] text-[12px] font-semibold">
                <span className="w-4 h-4 rounded-full bg-[#F97316] text-white flex items-center justify-center text-[10px] font-bold">
                  ★
                </span>
                <span>4.7★ Google, Clutch &amp; Upwork</span>
                <span className="text-[10px] font-medium text-[#9A3412] border-l border-[#FDBA74] pl-2">
                  53 Reviews
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divanex Engineering Core Showcase */}
        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16 sm:pb-20 text-center">
          <div className="inline-flex flex-col items-center gap-2 mb-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#93C5FD]">
              DIVANEX TECHNOLOGIES
            </span>
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-[#60A5FA]" />
              <span className="text-[18px] sm:text-[20px] font-semibold tracking-tight bg-gradient-to-r from-[#60A5FA] via-[#C084FC] to-[#34D399] bg-clip-text text-transparent">
                5 Core Engineering Disciplines
              </span>
            </div>
          </div>

          <h2
            className="text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.18] tracking-[-0.02em] text-white font-medium max-w-[860px] mx-auto mb-5"
            style={{ color: "#FFFFFF" }}
          >
            Ship Production SaaS, AI Systems &amp; Enterprise Platforms Faster
          </h2>

          <p className="text-[15px] sm:text-[16.5px] leading-[1.7] text-[#CBD5E1] max-w-[760px] mx-auto mb-8">
            Engineering across Custom SaaS, AI &amp; Workflow Automation, Web &amp; Mobile Apps,
            Enterprise ERP &amp; CRM, and Healthcare HMIS / Marketplace Systems—built by principal
            engineers in Jaipur for ambitious teams worldwide.
          </p>

          {/* Dual CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 mb-10 max-w-[420px] sm:max-w-none mx-auto">
            <Link
              href="/contact"
              onClick={() => trackEvent("book_consultation", { location: "hero" })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-semibold shadow-[0_8px_24px_rgba(37,99,235,0.4)] transition-all"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-[10px] bg-white/[0.04] hover:bg-white/[0.1] border border-white/35 text-white text-[14.5px] font-medium backdrop-blur-sm transition-all"
            >
              <span>View Case Studies</span>
            </Link>
          </div>

          {/* 3-Item Checkmark Trust Strip */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-0 text-[13px] sm:text-[13.5px] text-[#CBD5E1] mb-12">
            <div className="flex items-center gap-2 md:px-5">
              <Check className="w-4 h-4 text-[#34D399] shrink-0" />
              <span>Day-1 100% Source Code &amp; IP Assignment</span>
            </div>
            <span className="hidden md:block w-px h-4 bg-white/20" />
            <div className="flex items-center gap-2 md:px-5">
              <Check className="w-4 h-4 text-[#34D399] shrink-0" />
              <span>14-Day Architecture &amp; Discovery Sprints</span>
            </div>
            <span className="hidden md:block w-px h-4 bg-white/20" />
            <div className="flex items-center gap-2 md:px-5">
              <Check className="w-4 h-4 text-[#34D399] shrink-0" />
              <span>50+ Projects Delivered • 30-Day Free Hypercare</span>
            </div>
          </div>

          {/* Divanex Production Architecture Blueprint Card */}
          <div className="anim-fade-up-d2 relative max-w-[1160px] mx-auto rounded-2xl border border-white/12 bg-gradient-to-b from-[#0E1A3B]/90 to-[#070E24]/95 p-4 sm:p-6 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
                <span className="ml-2 text-[12px] font-mono text-[#94A3B8]">
                  divanex.technologies // full-stack-delivery-blueprint
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[11px] font-semibold text-[#34D399]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                TAKING NEW PROJECTS
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="rounded-xl bg-white/[0.04] border border-[#2563EB]/30 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#60A5FA]">
                    <Layers className="w-3.5 h-3.5" /> 01 • ARCHITECT
                  </span>
                  <span className="text-[11px] font-mono text-[#93C5FD]">Zero Seat Fees</span>
                </div>
                <div className="text-[15px] font-semibold text-white mb-1">
                  SaaS, ERP &amp; HMIS Systems
                </div>
                <p className="text-[12.5px] text-[#94A3B8] leading-relaxed">
                  Multi-tenant PostgreSQL RLS, Stripe/Razorpay billing, hospital OPD/IPD suites, and
                  custom supply-chain ERPs.
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.04] border border-[#10B981]/30 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#34D399]">
                    <ShieldCheck className="w-3.5 h-3.5" /> 02 • ENGINEER
                  </span>
                  <span className="text-[11px] font-mono text-[#6EE7B7]">60 FPS &amp; Sub-50ms</span>
                </div>
                <div className="text-[15px] font-semibold text-white mb-1">
                  Web, Mobile &amp; Live Telemetry
                </div>
                <p className="text-[12.5px] text-[#94A3B8] leading-relaxed">
                  Next.js 16, React Native, Flutter, Socket.io GPS dispatch, and OCPP 2.0.1 EV
                  mobility infrastructure.
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.04] border border-[#F97316]/30 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#FB923C]">
                    <Sparkles className="w-3.5 h-3.5" /> 03 • AUTOMATE
                  </span>
                  <span className="text-[11px] font-mono text-[#FDBA74]">AI &amp; WhatsApp</span>
                </div>
                <div className="text-[15px] font-semibold text-white mb-1">
                  Autonomous AI &amp; CRM Workflows
                </div>
                <p className="text-[12.5px] text-[#94A3B8] leading-relaxed">
                  RAG document assistants, WhatsApp Business Cloud API bots, and automated invoicing
                  wired into your operations.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#94A3B8]">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#60A5FA]" />
                <span>Next.js • React Native • Flutter • Python FastAPI • PostgreSQL • AWS</span>
              </div>
              <Link
                href="/tech-stack"
                className="text-[#60A5FA] hover:text-[#93C5FD] font-semibold inline-flex items-center gap-1"
              >
                Explore Tech Stack <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
