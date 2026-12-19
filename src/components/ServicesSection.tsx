"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { servicesData, type ServiceItem } from "@/data/services";
import {
  Layers,
  Smartphone,
  Cpu,
  TrendingUp,
  Palette,
  Cloud,
  Stethoscope,
  Briefcase,
  Banknote,
  UserCheck,
  ShoppingCart,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Database,
  ShieldCheck,
  Building2,
  Truck,
  Globe2,
  Search,
  X,
  Glasses,
  BatteryCharging,
  Bot,
  Utensils,
  Scale,
  Coins,
  Radio,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Smartphone,
  Cpu,
  TrendingUp,
  Palette,
  Cloud,
  Stethoscope,
  Briefcase,
  Banknote,
  UserCheck,
  ShoppingCart,
  GraduationCap,
  Database,
  ShieldCheck,
  Building2,
  Truck,
  Globe2,
  Glasses,
  BatteryCharging,
  Bot,
  Utensils,
  Scale,
  Coins,
  Radio,
};

type CategoryKey = "all" | "enterprise" | "fintech" | "ai-cloud";

const CATEGORY_MAP: Record<string, Exclude<CategoryKey, "all">> = {
  "hospital-healthcare-management": "enterprise",
  "enterprise-erp-systems": "enterprise",
  "custom-crm-automation": "enterprise",
  "edtech-learning-management": "enterprise",
  "real-estate-proptech": "enterprise",
  "logistics-fleet-telematics": "enterprise",
  "restaurant-pos-hospitality": "enterprise",
  "legaltech-contract-automation": "enterprise",
  "energytech-smart-grid": "enterprise",
  "fintech-banking-solutions": "fintech",
  "ecommerce-marketplace-platforms": "fintech",
  "saas-development": "fintech",
  "web-app-development": "fintech",
  "web3-defi-blockchain": "fintech",
  "ai-solutions-automation": "ai-cloud",
  "seo-digital-growth": "ai-cloud",
  "ui-ux-design": "ai-cloud",
  "cloud-devops": "ai-cloud",
  "cybersecurity-compliance": "ai-cloud",
  "iot-embedded-telemetry": "ai-cloud",
  "headless-cms-media": "ai-cloud",
  "generative-ai-agentic-fabric": "ai-cloud",
  "data-engineering-bi-analytics": "ai-cloud",
  "ar-vr-spatial-computing": "ai-cloud",
};

const CARD_TINTS = [
  { bg: "bg-[#EFF6FF]", text: "text-[#2563EB]", border: "border-[#DBEAFE]" },
  { bg: "bg-[#EFFBF4]", text: "text-[#059669]", border: "border-[#D1FAE5]" },
  { bg: "bg-[#FFF7ED]", text: "text-[#EA580C]", border: "border-[#FFEDD5]" },
  { bg: "bg-[#F5F3FF]", text: "text-[#7C3AED]", border: "border-[#EDE9FE]" },
];

export default function ServicesSection({
  isHome = false,
  items,
}: {
  isHome?: boolean;
  items?: ServiceItem[];
}) {
  const catalog = items && items.length > 0 ? items : servicesData;
  const [activeTab, setActiveTab] = useState<CategoryKey>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c = { all: catalog.length, enterprise: 0, fintech: 0, "ai-cloud": 0 };
    for (const s of catalog) {
      const cat = CATEGORY_MAP[s.id] ?? "enterprise";
      c[cat]++;
    }
    return c;
  }, [catalog]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((s) => {
      const cat = CATEGORY_MAP[s.id] ?? "enterprise";
      if (activeTab !== "all" && cat !== activeTab) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.features.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [catalog, activeTab, query]);

  const displayed = isHome ? filtered.slice(0, 8) : filtered;

  return (
    <div id="services" className="relative bg-white scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Section Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[760px]">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>WHAT WE BUILD • {catalog.length} CAPABILITIES</span>
            </div>
            <h2
              className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.16] text-[#111827] mb-3"
              style={{ color: "#111827" }}
            >
              Software Built for Your Exact Business Model
            </h2>
            <p className="text-[15.5px] text-[#4B5563] leading-relaxed">
              From multi-tenant SaaS and AI pipelines to clinical healthcare HMIS, zero-seat-fee
              ERPs, and multi-vendor marketplaces—built with Day-1 100% source code ownership.
            </p>
          </div>

          {!isHome && (
            <div className="relative w-full lg:w-[340px] shrink-0">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter capabilities (ERP, HMIS, AI...)"
                aria-label="Search engineering capabilities"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] bg-[#F9FAFB] focus:bg-white text-[14px] text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111827] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Filter Pills (Swipeable on mobile) */}
        {!isHome && (
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 mb-9 overflow-x-auto scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
            {(
              [
                { id: "all", label: `All Capabilities (${counts.all})` },
                { id: "enterprise", label: `Enterprise & Industry (${counts.enterprise})` },
                { id: "fintech", label: `SaaS, Fintech & Commerce (${counts.fintech})` },
                { id: "ai-cloud", label: `AI, Cloud & Data (${counts["ai-cloud"]})` },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)]"
                      : "bg-white border-[#E5E7EB] text-[#374151] hover:border-[#BFDBFE] hover:bg-[#EFF6FF]/60 hover:text-[#2563EB]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* 3-Column Editorial Capability Cards */}
        {displayed.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-12 text-center">
            <p className="text-[15px] text-[#4B5563] mb-4">
              No capabilities matched “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveTab("all");
              }}
              className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-[13.5px] font-semibold cursor-pointer"
            >
              Show All Capabilities
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayed.map((service, idx) => {
              const IconComp = ICON_MAP[service.iconName] ?? Layers;
              const tint = CARD_TINTS[idx % CARD_TINTS.length];
              return (
                <article
                  key={service.id}
                  className="group rounded-[20px] bg-white border border-[#E5E7EB] hover:border-[#BFDBFE] p-6 sm:p-7 shadow-[0_6px_24px_rgba(15,23,42,0.03)] hover:shadow-[0_16px_42px_rgba(37,99,235,0.10)] transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${tint.bg} ${tint.border} ${tint.text}`}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#EFFBF4] border border-[#D1FAE5] text-[10.5px] font-semibold text-[#047857]">
                        Production Ready
                      </span>
                    </div>

                    <h3
                      className="text-[20px] leading-snug text-[#111827] group-hover:text-[#2563EB] transition-colors mb-1.5"
                      style={{ color: "#111827" }}
                    >
                      {service.title}
                    </h3>
                    <p className={`text-[13px] font-medium mb-3 ${tint.text}`}>
                      {service.tagline}
                    </p>
                    <p className="text-[13.5px] text-[#4B5563] leading-relaxed mb-5 line-clamp-3">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {service.features.slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-[13px] text-[#374151]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
                          <span className="line-clamp-1">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#F3F4F6] flex items-center justify-between gap-3">
                    <span className="text-[11.5px] text-[#6B7280] truncate">
                      {service.deliverables?.[0] || "100% Source Code"}
                    </span>
                    <Link
                      href={`/services/${service.id}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#2563EB] hover:text-[#1D4ED8] shrink-0"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
