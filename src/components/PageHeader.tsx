"use client";

import Link from "next/link";
import SmartLink from "@/components/SmartLink";
import { ChevronRight, Home, ArrowRight, Terminal } from "lucide-react";
import { Icon } from "@/lib/iconRegistry";
import { usePageHeader } from "@/context/SiteContentContext";
import RichText from "@/components/RichText";

interface PageHeaderProps {
  route: string;
  tokens?: Record<string, string | number>;
}

function fill(value: string, tokens: Record<string, string | number> | undefined): string {
  if (!tokens) return value;
  return Object.entries(tokens).reduce(
    (out, [key, replacement]) => out.split(`{${key}}`).join(String(replacement)),
    value
  );
}

/**
 * Unified Cosmic Navy 2-column PageHeader used across all Divanex inner pages
 * (/services, /portfolio, /why-us, /process, /tech-stack, /testimonials, /faqs,
 * /contact, /security, /blog, and legal routes).
 */
export default function PageHeader({ route, tokens }: PageHeaderProps) {
  const content = usePageHeader(route);
  const stats = content.stats ?? [];

  return (
    <div className="relative bg-[#050B1E] text-white overflow-hidden border-b border-white/10">
      {/* Cosmic Aurora & Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 18% 20%, rgba(37,99,235,0.34), transparent 70%), radial-gradient(ellipse 45% 45% at 85% 75%, rgba(16,185,129,0.16), transparent 65%), radial-gradient(ellipse 40% 35% at 70% 15%, rgba(124,58,237,0.18), transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 lg:pt-40 pb-14 sm:pb-16">
        {/* Breadcrumb */}
        <nav
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/12 text-[12px] text-[#CBD5E1] mb-6"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-[#60A5FA]" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30" />
          <span className="text-white font-medium">{content.breadcrumbLabel}</span>
        </nav>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Eyebrow, Lighter Display H1, Description & Dual CTAs */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#2563EB]/20 border border-[#3B82F6]/35 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
              <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
              <Icon name={content.badgeIcon} className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>{content.badge}</span>
            </div>

            <h1
              className="text-[34px] sm:text-[44px] lg:text-[52px] tracking-[-0.025em] leading-[1.12] text-white"
              style={{ color: "#FFFFFF" }}
            >
              <span className="block">{content.title}</span>
              {content.titleHighlight && (
                <span className="block mt-1 bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#34D399] bg-clip-text text-transparent">
                  {content.titleHighlight}
                </span>
              )}
            </h1>

            <p className="text-[#CBD5E1] text-[15.5px] sm:text-[17px] leading-[1.7] max-w-[660px]">
              <RichText inline value={content.description} />
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <SmartLink
                href={content.actionHref || "/contact"}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-semibold shadow-[0_8px_24px_rgba(37,99,235,0.4)] transition-all"
              >
                <span>{content.actionLabel || "Book a Consultation"}</span>
                <ArrowRight className="w-4 h-4" />
              </SmartLink>

              <Link
                href="/live-demo"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/25 text-white text-[14.5px] font-medium backdrop-blur-xs transition-all"
              >
                <span>Explore Live Demos</span>
              </Link>
            </div>
          </div>

          {/* Right: Dark Glassmorphic KPI Cockpit */}
          <div className="lg:col-span-5">
            <div className="rounded-[24px] p-6 sm:p-7 border border-white/12 bg-white/[0.04] backdrop-blur-md shadow-[0_24px_70px_rgba(0,0,0,0.45)] space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-pulse" />
                  <span className="text-[11.5px] font-mono font-semibold uppercase tracking-wider text-[#E2E8F0]">
                    {content.statusText}
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#10B981]/20 border border-[#10B981]/35 text-[#6EE7B7] font-semibold">
                  VERIFIED
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {stats.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-[#3B82F6]/50 transition-all space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11.5px] font-medium text-[#94A3B8]">
                        {item.label}
                      </span>
                      <Icon name={item.icon} className="w-4 h-4 text-[#60A5FA]" />
                    </div>
                    <div className="text-[22px] sm:text-[24px] font-semibold text-white leading-none">
                      {fill(item.value, tokens)}
                    </div>
                    {item.detail && (
                      <div className="text-[11px] text-[#94A3B8] truncate">{item.detail}</div>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[12px] text-[#94A3B8]">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>100% Code &amp; IP Ownership</span>
                </div>
                <Link
                  href="/contact"
                  className="text-[#60A5FA] hover:text-white font-semibold inline-flex items-center gap-1"
                >
                  <span>Book Briefing</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
