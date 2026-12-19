"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ChevronRight } from "lucide-react";

interface LifecycleItem {
  label: string;
  href: string;
  expandable?: boolean;
  details?: string;
}

interface LifecyclePillar {
  id: string;
  phase: string;
  tagline: string;
  bg: string;
  border: string;
  diamond: string;
  accentText: string;
  decor: "blue" | "emerald" | "orange";
  items: LifecycleItem[];
}

const PILLARS: LifecyclePillar[] = [
  {
    id: "build",
    phase: "Build",
    tagline: "SaaS, Web & Mobile Products",
    bg: "bg-[#F0F5FF]",
    border: "border-[#DBEAFE]",
    diamond: "bg-[#2563EB]",
    accentText: "text-[#2563EB]",
    decor: "blue",
    items: [
      {
        label: "Custom SaaS Platforms",
        href: "/services/saas-development",
        expandable: true,
        details:
          "Multi-tenant cloud architectures with PostgreSQL RLS, Stripe/Razorpay subscription billing, RBAC, and auto-scaling microservices.",
      },
      {
        label: "Web & Mobile Applications",
        href: "/services/web-app-development",
        expandable: true,
        details:
          "60 FPS React Native & Flutter apps alongside Next.js web platforms with offline sync, push notifications, and real-time GPS telemetry.",
      },
      {
        label: "Multi-Vendor Marketplaces",
        href: "/services/ecommerce-marketplace-platforms",
        expandable: true,
        details:
          "B2B & B2C marketplaces with vendor portals, automated split-payment escrow, Algolia sub-30ms search, and multi-warehouse fulfillment.",
      },
      {
        label: "UI/UX Design Systems",
        href: "/services",
      },
    ],
  },
  {
    id: "operate",
    phase: "Operate",
    tagline: "Enterprise ERP, CRM & Healthcare",
    bg: "bg-[#EFFBF4]",
    border: "border-[#D1FAE5]",
    diamond: "bg-[#10B981]",
    accentText: "text-[#059669]",
    decor: "emerald",
    items: [
      {
        label: "Hospital & Healthcare HMIS",
        href: "/services/hospital-healthcare-management",
      },
      {
        label: "Enterprise ERP & Supply Chain",
        href: "/services/enterprise-erp-systems",
      },
      {
        label: "Custom CRM & WhatsApp Engines",
        href: "/services/custom-crm-automation",
      },
      {
        label: "Fintech & Digital Banking Ledgers",
        href: "/services/fintech-banking-solutions",
      },
    ],
  },
  {
    id: "automate",
    phase: "Automate",
    tagline: "AI Agents, Cloud & Growth",
    bg: "bg-[#FFF7ED]",
    border: "border-[#FFEDD5]",
    diamond: "bg-[#F97316]",
    accentText: "text-[#EA580C]",
    decor: "orange",
    items: [
      {
        label: "AI Agents & Workflow Automation",
        href: "/services/ai-solutions-automation",
        expandable: true,
        details:
          "Retrieval-augmented assistants, automated document/invoice pipelines, and WhatsApp/CRM AI agents wired directly into your systems.",
      },
      {
        label: "Cloud DevOps & Kubernetes Infra",
        href: "/services",
      },
      {
        label: "EdTech & University LMS Systems",
        href: "/services/edtech-learning-management",
      },
      {
        label: "Technical SEO & Conversion Rate Optimization",
        href: "/services",
      },
      {
        label: "24/7 Production Hypercare",
        href: "/process",
      },
    ],
  },
];

export default function LifecycleServicesSection() {
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="text-center max-w-[780px] mx-auto mb-12 sm:mb-14">
          <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-3">
            5 CORE ENGINEERING DISCIPLINES
          </div>
          <h2
            className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] font-semibold text-[#111827] mb-4"
            style={{ color: "#111827" }}
          >
            Build. Operate. Automate.
            <br />
            One Partner, Complete Ownership.
          </h2>
          <p className="text-[15.5px] sm:text-[16.5px] text-[#4B5563] leading-relaxed">
            End-to-end engineering continuity across SaaS products, custom enterprise software,
            healthcare HMIS, and AI workflow automation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className={`relative overflow-hidden rounded-[22px] border ${pillar.border} ${pillar.bg} p-7 sm:p-8 flex flex-col min-h-[440px] shadow-[0_8px_30px_rgba(15,23,42,0.03)]`}
            >
              <div className="mb-6 relative z-10">
                <h3
                  className="text-[28px] sm:text-[32px] font-semibold text-[#111827] tracking-tight"
                  style={{ color: "#111827" }}
                >
                  {pillar.phase}
                </h3>
                <p className={`text-[14px] font-medium mt-1 ${pillar.accentText}`}>
                  {pillar.tagline}
                </p>
              </div>

              <ul className="space-y-2.5 relative z-10 flex-1">
                {pillar.items.map((item) => {
                  const key = `${pillar.id}-${item.label}`;
                  const isOpen = expandedKey === key;

                  if (item.expandable) {
                    return (
                      <li
                        key={item.label}
                        className="rounded-xl bg-white/75 backdrop-blur-xs border border-black/[0.05] overflow-hidden transition-all"
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedKey(isOpen ? null : key)}
                          className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left text-[14.5px] font-medium text-[#111827] hover:text-[#2563EB] cursor-pointer"
                          aria-expanded={isOpen}
                        >
                          <span className="flex items-center gap-3">
                            <span className={`w-2 h-2 rotate-45 shrink-0 ${pillar.diamond}`} />
                            <span>{item.label}</span>
                          </span>
                          <span className="w-6 h-6 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#4B5563] shrink-0">
                            {isOpen ? (
                              <Minus className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 pt-0.5 text-[13.5px] text-[#4B5563] leading-relaxed border-t border-black/[0.04]">
                            <p className="mt-2 mb-2.5">{item.details}</p>
                            <Link
                              href={item.href}
                              className={`inline-flex items-center gap-1 text-[13px] font-semibold ${pillar.accentText} hover:underline`}
                            >
                              Explore service details <ChevronRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-white/75 hover:bg-white border border-black/[0.05] text-[14.5px] font-medium text-[#111827] hover:text-[#2563EB] transition-all"
                      >
                        <span className="flex items-center gap-3">
                          <span className={`w-2 h-2 rotate-45 shrink-0 ${pillar.diamond}`} />
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all shrink-0" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-6 opacity-30"
              >
                {pillar.decor === "blue" && (
                  <div className="flex items-end gap-2">
                    <div className="w-16 h-16 rounded-full bg-[#60A5FA]" />
                    <div className="w-24 h-24 rounded-tl-full bg-[#2563EB]" />
                  </div>
                )}
                {pillar.decor === "emerald" && (
                  <div className="flex items-end gap-2">
                    <div className="w-14 h-14 rounded-2xl rotate-12 bg-[#34D399]" />
                    <div className="w-24 h-24 rounded-full bg-[#10B981]" />
                  </div>
                )}
                {pillar.decor === "orange" && (
                  <div className="flex items-end gap-2">
                    <div className="w-16 h-16 rounded-full bg-[#FDBA74]" />
                    <div className="w-24 h-24 rounded-tl-[40px] bg-[#F97316]" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
