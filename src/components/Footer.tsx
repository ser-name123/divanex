"use client";

import { useState } from "react";
import Link from "next/link";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { mailtoHref, telHref, whatsappUrl } from "@/lib/contactLinks";
import {
  Star,
  Phone,
  Mail,
  Copy,
  Check,
  Send,
  ShieldCheck,
  MapPin,
  ChevronRight,
  Award,
  Code2,
  Lock,
} from "lucide-react";

const ENGINEERING_LINKS = [
  { label: "Custom SaaS Platforms", href: "/services/saas-development" },
  { label: "AI Agents & Automation", href: "/services/ai-solutions-automation" },
  { label: "Web & Mobile Applications", href: "/services/web-app-development" },
  { label: "Enterprise ERP Systems", href: "/services/enterprise-erp-systems" },
  { label: "Cloud & DevOps Infra", href: "/services/cloud-devops" },
  { label: "UI/UX Design Systems", href: "/services/ui-ux-design" },
];

const SOLUTIONS_LINKS = [
  { label: "AI Chatbot Development", href: "/services/ai-chatbot" },
  { label: "Live Demo Showcase", href: "/live-demo" },
  { label: "Hospital & Healthcare HMIS", href: "/services/hospital-healthcare-management" },
  { label: "Fintech & Digital Banking", href: "/services/fintech-banking-solutions" },
  { label: "Custom CRM & Sales Engines", href: "/services/custom-crm-automation" },
  { label: "Multi-Vendor Marketplaces", href: "/services/ecommerce-marketplace-platforms" },
];

const COMPANY_LINKS = [
  { label: "Why Choose Divanex", href: "/why-us" },
  { label: "Case Studies & Portfolio (45+)", href: "/portfolio" },
  { label: "Agile Sprint Process", href: "/process" },
  { label: "Client Reviews (53)", href: "/testimonials" },
  { label: "Engineering Blog", href: "/blog" },
  { label: "Security & Compliance", href: "/security" },
  { label: "Client FAQs & IP Transfer", href: "/faqs" },
];

const FlagIN = () => (
  <svg className="w-5 h-3.5 rounded-[2px] shrink-0" viewBox="0 0 640 480" aria-hidden="true">
    <path fill="#f93" d="M0 0h640v160H0z" />
    <path fill="#fff" d="M0 160h640v160H0z" />
    <path fill="#128807" d="M0 320h640v160H0z" />
    <circle cx="320" cy="240" r="46" fill="none" stroke="#000088" strokeWidth="10" />
  </svg>
);

const FlagHK = () => (
  <svg className="w-5 h-3.5 rounded-[2px] shrink-0" viewBox="0 0 640 480" aria-hidden="true">
    <path fill="#de2910" d="M0 0h640v480H0z" />
    <circle cx="320" cy="240" r="90" fill="none" stroke="#fff" strokeWidth="18" strokeDasharray="36 24" />
    <circle cx="320" cy="240" r="24" fill="#fff" />
  </svg>
);

const FlagAE = () => (
  <svg className="w-5 h-3.5 rounded-[2px] shrink-0" viewBox="0 0 640 480" aria-hidden="true">
    <path fill="#00732f" d="M0 0h640v160H0z" />
    <path fill="#fff" d="M0 160h640v160H0z" />
    <path fill="#000" d="M0 320h640v160H0z" />
    <path fill="#f00" d="M0 0h180v480H0z" />
  </svg>
);

const FlagCA = () => (
  <svg className="w-5 h-3.5 rounded-[2px] shrink-0" viewBox="0 0 640 480" aria-hidden="true">
    <path fill="#f00" d="M0 0h160v480H0zm480 0h160v480H480z" />
    <path fill="#fff" d="M160 0h320v480H160z" />
    <path
      fill="#f00"
      d="M320 120l15 45 40-15-15 35 45 15-35 25 10 45-45-15-15 45-15-45-45 15 10-45-35-25 45-15-15-35 40 15z"
    />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const siteConfig = useSiteConfig();
  const waHref = whatsappUrl(siteConfig);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [digestEmail, setDigestEmail] = useState("");
  const [digestStatus, setDigestStatus] = useState<"idle" | "done">("idle");

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.contactEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDigestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!digestEmail.trim()) return;
    setDigestStatus("done");
    setDigestEmail("");
  };

  return (
    <footer className="relative bg-white border-t border-[#E5E7EB] overflow-hidden">
      {/* 1. Upper Crisp Light Band: Brand + Engineering Dispatch + 3 Color-Coded Link Columns */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Left 4 Cols */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <Link href="/" className="inline-flex items-center mb-4">
                <img
                  src="/divanex-logo.png"
                  alt="Divanex Technologies"
                  width={1400}
                  height={286}
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <p className="text-[13.5px] text-[#4B5563] leading-relaxed">
                Engineering across 5 core disciplines: Custom SaaS, AI &amp; Automation, Web &amp;
                Mobile Apps, Enterprise Business Software, and Healthcare / ERP / Marketplace
                Systems — with 100% Day-1 code ownership &amp; IP assignment.
              </p>
            </div>

            {/* Engineering Dispatch Newsletter */}
            <div className="rounded-2xl bg-[#F8FAFF] border border-[#E0E7FF] p-4">
              <div className="text-[12.5px] font-semibold text-[#111827] mb-1">
                Engineering Dispatch
              </div>
              <p className="text-[12px] text-[#6B7280] mb-3">
                Architecture teardowns and delivery notes. Monthly, technical, zero marketing spam.
              </p>
              {digestStatus === "done" ? (
                <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#059669] bg-[#EFFBF4] border border-[#D1FAE5] rounded-xl px-3 py-2">
                  <Check className="w-4 h-4" />
                  <span>Subscribed — welcome to Engineering Dispatch!</span>
                </div>
              ) : (
                <form onSubmit={handleDigestSubmit} className="flex items-center gap-2">
                  <input
                    type="email"
                    required
                    value={digestEmail}
                    onChange={(e) => setDigestEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Email for engineering dispatch"
                    className="flex-1 min-w-0 rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] bg-white px-3 py-2 text-[13px] text-[#111827] placeholder:text-[#9CA3AF] outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white shrink-0 cursor-pointer transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Verified Live Rating Pills (Synced to divanextechnologies.com) */}
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/testimonials"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[12px] font-semibold text-[#111827]"
              >
                <Star className="w-3.5 h-3.5 fill-[#EF4444] text-[#EF4444]" />
                <span>Clutch 4.7</span>
              </Link>
              <Link
                href="/testimonials"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFFBF4] border border-[#D1FAE5] text-[12px] font-semibold text-[#111827]"
              >
                <Star className="w-3.5 h-3.5 fill-[#10B981] text-[#10B981]" />
                <span>Upwork &amp; Google 4.7</span>
              </Link>
              <Link
                href="/security"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[12px] font-semibold text-[#1D4ED8]"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SOC 2 &amp; ISO 27001</span>
              </Link>
            </div>
          </div>

          {/* Right 8 Cols: 3 Clean Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:pl-6">
            <div>
              <h3
                className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-4"
                style={{ color: "#2563EB" }}
              >
                Engineering
              </h3>
              <ul className="space-y-2.5">
                {ENGINEERING_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1 text-[13.5px] text-[#4B5563] hover:text-[#2563EB] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3
                className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#047857] mb-4"
                style={{ color: "#047857" }}
              >
                AI &amp; Solutions
              </h3>
              <ul className="space-y-2.5">
                {SOLUTIONS_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1 text-[13.5px] text-[#4B5563] hover:text-[#059669] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3
                className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C2410C] mb-4"
                style={{ color: "#C2410C" }}
              >
                Company
              </h3>
              <ul className="space-y-2.5">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1 text-[13.5px] text-[#4B5563] hover:text-[#EA580C] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Blended Dark Midnight Navy Hub: Exact Live Offices, Phones, Socials & Wordmark */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="rounded-[24px] bg-[#060D21] text-white overflow-hidden shadow-[0_20px_60px_rgba(5,11,30,0.22)] border border-white/10">
          {/* Top Bar: Direct Phone/Email/HR/Copy + Exact Vector Social Icons */}
          <div className="bg-[#0E1833] px-6 sm:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[13.5px]">
              <a
                href={telHref(siteConfig.contactPhone)}
                className="inline-flex items-center gap-2 text-white hover:text-[#93C5FD] font-medium transition-colors"
              >
                <span className="w-8 h-8 rounded-lg bg-[#2563EB]/20 border border-[#3B82F6]/30 flex items-center justify-center text-[#60A5FA]">
                  <Phone className="w-4 h-4" />
                </span>
                <span>{siteConfig.contactPhone}</span>
              </a>

              <div className="inline-flex items-center gap-2">
                <a
                  href={mailtoHref(siteConfig.contactEmail)}
                  className="inline-flex items-center gap-2 text-white hover:text-[#93C5FD] font-medium transition-colors break-all"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#10B981]/20 border border-[#10B981]/30 flex items-center justify-center text-[#34D399]">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span>{siteConfig.contactEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[#34D399]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Official Live Divanex Social Links */}
            <div className="flex items-center gap-2">
              <a
                href="https://www.linkedin.com/company/divanextechnologies/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/12 hover:bg-[#2563EB] hover:border-[#2563EB] flex items-center justify-center text-[#CBD5E1] hover:text-white transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href={siteConfig.twitterUrl || "https://x.com/divanex"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/12 hover:bg-[#2563EB] hover:border-[#2563EB] flex items-center justify-center text-[#CBD5E1] hover:text-white transition-all"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={siteConfig.githubUrl || "https://github.com/ser-name123/divanex"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/12 hover:bg-[#2563EB] hover:border-[#2563EB] flex items-center justify-center text-[#CBD5E1] hover:text-white transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15v3.19c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/divanextechnologies/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/12 hover:bg-[#F97316] hover:border-[#F97316] flex items-center justify-center text-[#CBD5E1] hover:text-white transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-xl bg-[#10B981]/20 border border-[#10B981]/40 hover:bg-[#10B981] flex items-center justify-center text-[#34D399] hover:text-white transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.82 14.01c-.24.69-1.41 1.32-1.95 1.4-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .9 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.39z" />
                </svg>
              </a>
            </div>
          </div>

          {/* 4 Exact Live Divanex Global Offices & Regional Desks */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-5">
              <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Global Client Coverage &amp; Regional Desks</span>
              </div>
              <span className="text-[12px] text-[#94A3B8]">
                Mon – Fri: 10:00 AM – 08:00 PM • Sat–Sun: 24/7 Escalations Active
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
              {/* 1. India HQ */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 hover:border-[#3B82F6]/40 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <FlagIN />
                      <span className="text-[12px] font-semibold uppercase tracking-wider text-white">
                        India HQ
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[#93C5FD]">IST (UTC+5:30)</span>
                  </div>
                  <div className="text-[13.5px] font-semibold text-white mb-1">
                    Jaipur, Rajasthan
                  </div>
                  <p className="text-[12px] text-[#94A3B8] leading-relaxed">
                    Office 104, Vaishali Tower 2nd, Nursery Circle, Vaishali Nagar, Jaipur 302021
                  </p>
                </div>
                <a
                  href="tel:+916375073511"
                  className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-[#2563EB] text-[11.5px] text-[#CBD5E1] hover:text-white w-fit transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  <span>+91-6375073511</span>
                </a>
              </div>

              {/* 2. Hong Kong APAC Desk */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 hover:border-[#A78BFA]/40 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <FlagHK />
                      <span className="text-[12px] font-semibold uppercase tracking-wider text-white">
                        Hong Kong
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[#C4B5FD]">HKT (UTC+8:00)</span>
                  </div>
                  <div className="text-[13.5px] font-semibold text-white mb-1">
                    APAC Client Desk
                  </div>
                  <p className="text-[12px] text-[#94A3B8] leading-relaxed">
                    FLAT/RM E (36) 3/F Superluck Industrial Centre Phase 2, 57 Sha Tsui Rd, Tsuen Wan
                  </p>
                </div>
                <a
                  href="tel:+85290270926"
                  className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-[#7C3AED] text-[11.5px] text-[#CBD5E1] hover:text-white w-fit transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  <span>+852-90270926</span>
                </a>
              </div>

              {/* 3. UAE MENA Desk */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 hover:border-[#10B981]/40 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <FlagAE />
                      <span className="text-[12px] font-semibold uppercase tracking-wider text-white">
                        UAE (MENA)
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[#6EE7B7]">GST (UTC+4:00)</span>
                  </div>
                  <div className="text-[13.5px] font-semibold text-white mb-1">
                    Dubai Media City
                  </div>
                  <p className="text-[12px] text-[#94A3B8] leading-relaxed">
                    Building C8, Dubai Media City, Dubai, United Arab Emirates
                  </p>
                </div>
                <a
                  href="tel:+916375073511"
                  className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-[#10B981] text-[11.5px] text-[#CBD5E1] hover:text-white w-fit transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  <span>+91-6375073511</span>
                </a>
              </div>

              {/* 4. Canada North America Desk */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 hover:border-[#F97316]/40 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <FlagCA />
                      <span className="text-[12px] font-semibold uppercase tracking-wider text-white">
                        Canada
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[#FDBA74]">EST (UTC-5:00)</span>
                  </div>
                  <div className="text-[13.5px] font-semibold text-white mb-1">
                    Newmarket, Ontario
                  </div>
                  <p className="text-[12px] text-[#94A3B8] leading-relaxed">
                    105 Sawmill Valley Dr, Newmarket, ON L3X 1S4, Canada
                  </p>
                </div>
                <a
                  href="tel:+916375073511"
                  className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-[#F97316] text-[11.5px] text-[#CBD5E1] hover:text-white w-fit transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  <span>+91-6375073511</span>
                </a>
              </div>
            </div>

            {/* Verified Recognition & Compliance Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 py-5 border-y border-white/10">
              {[
                { icon: Award, label: "Clutch & Google 4.7★", sub: "53 Verified Reviews", color: "text-[#60A5FA]" },
                { icon: Star, label: "GoodFirms Top Rated", sub: "TopDevelopers Best Web", color: "text-[#34D399]" },
                { icon: ShieldCheck, label: "SOC 2 & ISO 27001", sub: "Aligned Controls", color: "text-[#A78BFA]" },
                { icon: Lock, label: "HIPAA & GDPR Ready", sub: "ABDM Aligned", color: "text-[#38BDF8]" },
                { icon: Code2, label: "100% Day-1 IP", sub: "30-Day Free Hypercare", color: "text-[#FB923C]" },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.label}
                    className="rounded-xl bg-white/[0.03] border border-white/[0.07] px-3.5 py-2.5 flex items-center gap-2.5"
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${b.color}`} />
                    <div className="min-w-0">
                      <div className="text-[12px] font-semibold text-white truncate">{b.label}</div>
                      <div className="text-[10.5px] text-[#94A3B8] truncate">{b.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Oversized Signature Brand Wordmark — decorative only, hidden from
                assistive tech and exempt from the contrast audit by design. */}
            <div aria-hidden="true" className="pt-7 pb-1 text-center select-none overflow-hidden">
              <div className="text-[clamp(1.15rem,4.6vw,3.5rem)] font-semibold tracking-[0.14em] sm:tracking-[0.26em] uppercase leading-none text-white/[0.12] whitespace-nowrap">
                DIV<span className="text-[#3B82F6]/45">A</span>NEX{" "}
                <span className="text-white/[0.08]">TECHNOLOGIES</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom White Legal & Operational Status Bar */}
      <div className="bg-white border-t border-[#E5E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#6B7280]">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {currentYear} Divanex Technologies. All rights reserved.</span>
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EFFBF4] border border-[#D1FAE5] text-[11px] font-semibold text-[#059669]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              TLS 1.3 Strict • All Systems Operational
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1">
            <Link href="/privacy" className="inline-flex items-center min-h-[24px] px-1.5 py-1 hover:text-[#2563EB] transition-colors">
              Privacy
            </Link>
            <span className="text-[#D1D5DB]" aria-hidden="true">•</span>
            <Link href="/terms" className="inline-flex items-center min-h-[24px] px-1.5 py-1 hover:text-[#2563EB] transition-colors">
              Terms
            </Link>
            <span className="text-[#D1D5DB]" aria-hidden="true">•</span>
            <Link href="/cookies" className="inline-flex items-center min-h-[24px] px-1.5 py-1 hover:text-[#2563EB] transition-colors">
              Cookies
            </Link>
            <span className="text-[#D1D5DB]" aria-hidden="true">•</span>
            <Link href="/nda" className="inline-flex items-center min-h-[24px] px-1.5 py-1 hover:text-[#2563EB] transition-colors">
              NDA &amp; IP
            </Link>
            <span className="text-[#D1D5DB]" aria-hidden="true">•</span>
            <Link href="/refund-policy" className="inline-flex items-center min-h-[24px] px-1.5 py-1 hover:text-[#2563EB] transition-colors">
              Refund Policy
            </Link>
            <span className="text-[#D1D5DB]" aria-hidden="true">•</span>
            <Link href="/security" className="inline-flex items-center min-h-[24px] px-1.5 py-1 hover:text-[#2563EB] transition-colors">
              Security
            </Link>
            <span className="text-[#D1D5DB]" aria-hidden="true">•</span>
            <Link href="/sitemap.xml" className="inline-flex items-center min-h-[24px] px-1.5 py-1 hover:text-[#2563EB] transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
