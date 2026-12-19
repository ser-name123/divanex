"use client";

import { useState, useEffect, useRef } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { telHref, whatsappUrl } from "@/lib/contactLinks";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Phone,
  ArrowUpRight,
  Sparkles,
  Layers,
  Cloud,
  Cpu,
  ShieldCheck,
  Building2,
  HeartPulse,
  Truck,
  Landmark,
  Boxes,
  BookOpen,
  Users,
  HelpCircle,
  Code2,
  MessageCircle,
  Calendar,
} from "lucide-react";

interface NavbarProps {
  onOpenConsultation?: () => void;
}

type DropdownKey = "ai" | "services" | "industries" | "company" | null;

const SERVICE_PILLARS = [
  {
    title: "Product & SaaS",
    subtitle: "Architected for scale",
    icon: Layers,
    tint: "bg-[#F0F5FF] border-[#DBEAFE]",
    iconCls: "bg-[#2563EB] text-white",
    dot: "bg-[#2563EB]",
    hover: "hover:bg-white hover:text-[#2563EB]",
    links: [
      { label: "Custom SaaS Platforms", href: "/services/saas-development" },
      { label: "Web & Mobile Applications", href: "/services/web-app-development" },
      { label: "Enterprise ERP Systems", href: "/services/enterprise-erp-systems" },
      { label: "UI/UX Design Systems", href: "/services" },
    ],
  },
  {
    title: "AI & Data Systems",
    subtitle: "Production-grade intelligence",
    icon: Cpu,
    tint: "bg-[#EFFBF4] border-[#D1FAE5]",
    iconCls: "bg-[#10B981] text-white",
    dot: "bg-[#10B981]",
    hover: "hover:bg-white hover:text-[#059669]",
    links: [
      { label: "AI Chatbot Development", href: "/services/ai-chatbot" },
      { label: "AI Agents & Workflow Automation", href: "/services/ai-solutions-automation" },
      { label: "Custom CRM & WhatsApp Bots", href: "/services/custom-crm-automation" },
      { label: "Hospital & Healthcare HMIS", href: "/services/hospital-healthcare-management" },
    ],
  },
  {
    title: "Cloud & Marketplaces",
    subtitle: "Zero-downtime scale",
    icon: Cloud,
    tint: "bg-[#FFF7ED] border-[#FFEDD5]",
    iconCls: "bg-[#F97316] text-white",
    dot: "bg-[#F97316]",
    hover: "hover:bg-white hover:text-[#EA580C]",
    links: [
      { label: "Multi-Vendor Marketplaces", href: "/services/ecommerce-marketplace-platforms" },
      { label: "EdTech & University LMS", href: "/services/edtech-learning-management" },
      { label: "Security & SOC 2 Hardening", href: "/security" },
      { label: "24/7 Production Hypercare", href: "/process" },
    ],
  },
];

const AI_ITEMS = [
  {
    title: "AI Chatbot Development",
    desc: "RAG-powered Website, WhatsApp & Instagram chatbots with <500ms latency.",
    href: "/services/ai-chatbot",
    icon: Sparkles,
    badge: "New",
  },
  {
    title: "AI Agents & Workflow Automation",
    desc: "RAG document assistants and autonomous pipelines wired into your ERP & CRM.",
    href: "/services/ai-solutions-automation",
    icon: Cpu,
    badge: "Popular",
  },
  {
    title: "Live Demo Showcase",
    desc: "Explore 15+ ready-to-launch white-label suites with 100% source code.",
    href: "/live-demo",
    icon: Boxes,
  },
  {
    title: "SOC 2 & HIPAA-Ready Security",
    desc: "PostgreSQL RLS, double-entry audit trails, and zero-trust cloud perimeters.",
    href: "/security",
    icon: ShieldCheck,
  },
];

const INDUSTRY_ITEMS = [
  {
    title: "ISVs & Digital Natives",
    desc: "Multi-tenant SaaS, developer platforms, and AI-first products",
    href: "/#industries",
    icon: Code2,
  },
  {
    title: "Healthcare & HMIS",
    desc: "HIPAA-ready clinical platforms, EHR workflows & patient portals",
    href: "/#industries",
    icon: HeartPulse,
  },
  {
    title: "Logistics & Mobility",
    desc: "Sub-15 min hyperlocal dispatch, GPS telemetry & fleet apps",
    href: "/#industries",
    icon: Truck,
  },
  {
    title: "Fintech & BFSI",
    desc: "Payment orchestration, compliance automation & audit ledgers",
    href: "/#industries",
    icon: Landmark,
  },
  {
    title: "PropTech & Enterprise ERP",
    desc: "Coliving OS, AutoPay billing & zero-seat-fee custom ERPs",
    href: "/#industries",
    icon: Building2,
  },
];

const COMPANY_ITEMS = [
  {
    title: "Why Divanex",
    desc: "100% code ownership, direct senior engineers & zero handoffs",
    href: "/why-us",
    icon: ShieldCheck,
  },
  {
    title: "Client Testimonials",
    desc: "Verified 4.9★ Clutch & 5.0★ Upwork client reviews",
    href: "/testimonials",
    icon: Users,
  },
  {
    title: "Production Tech Stack",
    desc: "Next.js, React Native, Python, PostgreSQL, AWS & LLMs",
    href: "/tech-stack",
    icon: Code2,
  },
  {
    title: "Latest Thinking & Blog",
    desc: "Deep engineering blueprints on AI, SaaS & distributed systems",
    href: "/blog",
    icon: BookOpen,
  },
  {
    title: "FAQs & IP Transfer",
    desc: "Clear answers on pricing, NDAs, sprints & ownership",
    href: "/faqs",
    icon: HelpCircle,
  },
  {
    title: "Security Specs",
    desc: "Zero-trust cloud perimeters & OWASP hardening standards",
    href: "/security",
    icon: ShieldCheck,
  },
];

export default function Navbar({ onOpenConsultation: _onOpenConsultation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const siteConfig = useSiteConfig();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock background body scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = (key: DropdownKey) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setOpenDropdown(key);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const { props: wordmark } = getImageProps({
    src: "/divanex-logo.png",
    alt: "Divanex Technologies",
    width: 1400,
    height: 286,
    sizes: "(min-width: 1024px) 182px, 160px",
    priority: true,
  });

  const { props: iconProps } = getImageProps({
    src: "/brand-logo-icon.png",
    alt: "Divanex Technologies",
    width: 512,
    height: 512,
    sizes: "40px",
    priority: true,
  });

  const waHref = whatsappUrl(siteConfig);

  const triggerCls = (active: boolean) =>
    `inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13.5px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
      active
        ? "text-[#2563EB] bg-[#EFF6FF]"
        : "text-[#1F2937] hover:text-[#2563EB] hover:bg-[#F3F4F6]/80"
    }`;

  return (
    <header ref={navRef} className="fixed top-0 left-0 right-0 z-50">
      {/* Slim Divanex Top Utility Strip — collapses smoothly on scroll */}
      <div
        className={`hidden lg:block bg-[#050B1E] text-white transition-all duration-300 overflow-hidden ${
          scrolled ? "max-h-0 opacity-0" : "max-h-9 opacity-100"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-8 h-9 flex items-center justify-between text-[12px]">
          <div className="flex items-center gap-2.5 text-[#CBD5E1]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
            <span>
              <strong className="text-white font-semibold">AI &amp; SaaS Build Slots Open</strong>{" "}
              — 100% Source Code &amp; IP Ownership • Direct Principal Engineers
            </span>
          </div>

          <div className="flex items-center gap-5 text-[#CBD5E1]">
            <a
              href={telHref(siteConfig.contactPhone)}
              className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3 h-3 text-[#60A5FA]" />
              <span>{siteConfig.contactPhone}</span>
            </a>
            <span className="w-px h-3 bg-white/15" />
            <Link
              href="/contact"
              className="text-[#93C5FD] hover:text-white font-semibold inline-flex items-center gap-1 transition-colors"
            >
              <span>Free Architecture Review</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Frosted Glass Navigation Bar */}
      <div
        className={`transition-all duration-200 bg-white/92 backdrop-blur-xl ${
          scrolled
            ? "border-b border-[#E5E7EB] shadow-[0_8px_30px_rgba(15,23,42,0.07)] py-2.5"
            : "border-b border-[#F3F4F6] py-3.5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Divanex Logo */}
          <Link href="/" className="flex items-center shrink-0" aria-label="Divanex Technologies — Home">
            <picture>
              <source media="(min-width: 640px)" srcSet={wordmark.srcSet} />
              <img
                {...iconProps}
                className="w-[40px] h-[40px] sm:w-[166px] lg:w-[180px] sm:h-auto object-contain"
              />
            </picture>
          </Link>

          {/* Center: Clean 6-Item Divanex Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {/* 1. AI & Continuum */}
            <div
              onMouseEnter={() => handleMouseEnter("ai")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "ai" ? null : "ai")}
                className={triggerCls(openDropdown === "ai")}
                aria-expanded={openDropdown === "ai"}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2563EB] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2563EB]" />
                </span>
                <span>AI &amp; Solutions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === "ai" ? "rotate-180 text-[#2563EB]" : "text-[#6B7280]"
                  }`}
                />
              </button>
            </div>

            {/* 2. Services Mega-Menu */}
            <div
              onMouseEnter={() => handleMouseEnter("services")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "services" ? null : "services")}
                className={triggerCls(openDropdown === "services")}
                aria-expanded={openDropdown === "services"}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === "services" ? "rotate-180 text-[#2563EB]" : "text-[#6B7280]"
                  }`}
                />
              </button>
            </div>

            {/* 3. Industries */}
            <div
              onMouseEnter={() => handleMouseEnter("industries")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "industries" ? null : "industries")}
                className={triggerCls(openDropdown === "industries")}
                aria-expanded={openDropdown === "industries"}
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === "industries" ? "rotate-180 text-[#2563EB]" : "text-[#6B7280]"
                  }`}
                />
              </button>
            </div>

            {/* 4. Live Demo */}
            <Link
              href="/live-demo"
              className={triggerCls(pathname === "/live-demo")}
            >
              <span>Live Demo</span>
              <span className="px-1.5 py-0.5 rounded-md bg-[#FFF7ED] border border-[#FED7AA] text-[#EA580C] text-[10px] font-semibold leading-none">
                New
              </span>
            </Link>

            {/* 5. Work / Portfolio */}
            <Link
              href="/portfolio"
              className={triggerCls(pathname === "/portfolio")}
            >
              Case Studies
            </Link>

            {/* 5. Process */}
            <Link
              href="/process"
              className={triggerCls(pathname === "/process")}
            >
              How We Work
            </Link>

            {/* 6. Company & Insights */}
            <div
              onMouseEnter={() => handleMouseEnter("company")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "company" ? null : "company")}
                className={triggerCls(openDropdown === "company")}
                aria-expanded={openDropdown === "company"}
              >
                <span>Company</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === "company" ? "rotate-180 text-[#2563EB]" : "text-[#6B7280]"
                  }`}
                />
              </button>
            </div>
          </nav>

          {/* Right Action Cluster: Glowing AI Pill + WhatsApp + Start a Project CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <Link
              href="/services/ai-chatbot"
              aria-label="AI Chatbot & Conversational AI"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white text-[11.5px] font-bold shadow-[0_0_18px_rgba(37,99,235,0.45)] hover:scale-105 transition-transform"
              title="AI Chatbot & Conversational AI"
            >
              AI
            </Link>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] hover:border-[#A7F3D0] bg-white hover:bg-[#EFFBF4] text-[#374151] hover:text-[#047857] text-[13px] font-medium transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#10B981]" />
              <span>WhatsApp</span>
            </a>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white text-[13.5px] font-semibold shadow-[0_6px_18px_rgba(37,99,235,0.28)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.38)] transition-all"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#E5E7EB] text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* MEGA MENU 1: Services (3 Pastel Pillars + 1 Dark Cosmic Featured CTA Card) */}
      {openDropdown === "services" && (
        <div
          onMouseEnter={() => handleMouseEnter("services")}
          onMouseLeave={handleMouseLeave}
          className="anim-pop-in hidden lg:block absolute left-0 right-0 top-full bg-white/98 backdrop-blur-xl border-b border-[#E5E7EB] shadow-[0_24px_64px_rgba(15,23,42,0.12)]"
        >
          <div className="max-w-[1440px] mx-auto px-8 py-7">
            <div className="grid grid-cols-12 gap-5">
              {/* 3 Pastel Capability Columns */}
              <div className="col-span-9 grid grid-cols-3 gap-4">
                {SERVICE_PILLARS.map((col) => {
                  const Icon = col.icon;
                  return (
                    <div
                      key={col.title}
                      className={`rounded-2xl border p-5 ${col.tint}`}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${col.iconCls}`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[14.5px] font-semibold text-[#111827] leading-tight">
                            {col.title}
                          </div>
                          <div className="text-[11.5px] text-[#6B7280] mt-0.5">
                            {col.subtitle}
                          </div>
                        </div>
                      </div>
                      <ul className="space-y-1">
                        {col.links.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenDropdown(null)}
                              className={`group flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium text-[#374151] transition-all ${col.hover}`}
                            >
                              <span className="flex items-center gap-2.5">
                                <span className={`w-1.5 h-1.5 rounded-full ${col.dot}`} />
                                <span>{item.label}</span>
                              </span>
                              <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {/* 4th Column: Bespoke Dark Cosmic Spotlight Card */}
              <div className="col-span-3 rounded-2xl bg-[#050B1E] text-white p-5 relative overflow-hidden flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 90% 10%, rgba(37,99,235,0.4), transparent 60%), radial-gradient(circle at 10% 90%, rgba(16,185,129,0.22), transparent 55%)",
                  }}
                />
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[10.5px] font-semibold text-[#93C5FD] mb-3">
                    <Calendar className="w-3 h-3" /> FREE 45-MIN SESSION
                  </span>
                  <div className="text-[16px] font-semibold text-white leading-snug mb-2">
                    Architecture &amp; AI Roadmap Review
                  </div>
                  <p className="text-[12.5px] text-[#94A3B8] leading-relaxed">
                    Talk directly with a principal engineer—get scope, stack, and a realistic sprint
                    plan with zero obligation.
                  </p>
                </div>
                <div className="relative z-10 mt-5 pt-3 border-t border-white/10 flex items-center justify-between">
                  <Link
                    href="/contact"
                    onClick={() => setOpenDropdown(null)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white hover:text-[#60A5FA] transition-colors"
                  >
                    <span>Book Strategy Call</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-[#F3F4F6] flex items-center justify-between text-[12.5px] text-[#6B7280]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                  14-Day Transparent Sprints
                </span>
                <span>•</span>
                <span>100% Source Code &amp; IP Ownership</span>
                <span>•</span>
                <span>SOC 2–Aligned Delivery</span>
              </div>
              <Link
                href="/services"
                onClick={() => setOpenDropdown(null)}
                className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                Explore All Services <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* MEGA MENU 2: AI & Continuum */}
      {openDropdown === "ai" && (
        <div
          onMouseEnter={() => handleMouseEnter("ai")}
          onMouseLeave={handleMouseLeave}
          className="anim-pop-in hidden lg:block absolute left-0 right-0 top-full bg-white/98 backdrop-blur-xl border-b border-[#E5E7EB] shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
        >
          <div className="max-w-[1320px] mx-auto px-8 py-6 grid grid-cols-12 gap-6">
            <div className="col-span-4 rounded-2xl bg-[#050B1E] text-white p-6 relative overflow-hidden flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 80% 20%, rgba(37,99,235,0.42), transparent 60%)",
                }}
              />
              <div className="relative z-10">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#93C5FD] mb-2">
                  DIVANEX AI ENGINEERING
                </div>
                <div className="text-[22px] font-semibold bg-gradient-to-r from-[#60A5FA] via-[#C084FC] to-[#34D399] bg-clip-text text-transparent mb-2">
                  AI &amp; Automation
                </div>
                <p className="text-[13px] text-[#CBD5E1] leading-relaxed">
                  Ship custom AI agents, RAG pipelines, and WhatsApp CRM automations with 100%
                  source code ownership and zero vendor lock-in.
                </p>
              </div>
              <Link
                href="/services/ai-solutions-automation"
                onClick={() => setOpenDropdown(null)}
                className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#60A5FA] hover:text-white"
              >
                Explore AI Services <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="col-span-8 grid grid-cols-2 gap-3.5">
              {AI_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="group p-4 rounded-2xl border border-[#E5E7EB] hover:border-[#BFDBFE] hover:bg-[#F8FAFF] transition-all flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-semibold text-[#111827] group-hover:text-[#2563EB]">
                          {item.title}
                        </span>
                        {item.badge && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[12.5px] text-[#6B7280] mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MEGA MENU 3 & 4: Industries / Company */}
      {(openDropdown === "industries" || openDropdown === "company") && (
        <div
          onMouseEnter={() => handleMouseEnter(openDropdown)}
          onMouseLeave={handleMouseLeave}
          className="anim-pop-in hidden lg:block absolute left-0 right-0 top-full bg-white/98 backdrop-blur-xl border-b border-[#E5E7EB] shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
        >
          <div className="max-w-[1320px] mx-auto px-8 py-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-4">
              {openDropdown === "industries"
                ? "VERTICAL DOMAIN EXPERTISE"
                : "ABOUT DIVANEX & RESOURCES"}
            </div>
            <div className="grid grid-cols-3 gap-3.5">
              {(openDropdown === "industries" ? INDUSTRY_ITEMS : COMPANY_ITEMS).map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="group p-4 rounded-2xl border border-[#E5E7EB] hover:border-[#BFDBFE] hover:bg-[#F8FAFF] transition-all flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#F3F4F6] text-[#374151] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-[#111827] group-hover:text-[#2563EB]">
                        {item.title}
                      </div>
                      <p className="text-[12.5px] text-[#6B7280] mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="anim-pop-in lg:hidden bg-white border-t border-[#E5E7EB] max-h-[82vh] overflow-y-auto px-4 py-4 space-y-2 shadow-2xl">
          {(
            [
              { key: "ai", label: "AI & Solutions", dot: true },
              { key: "services", label: "Services", dot: false },
              { key: "industries", label: "Industries", dot: false },
              { key: "company", label: "Company & Resources", dot: false },
            ] as const
          ).map((group) => {
            const isOpen = mobileAccordion === group.key;
            const links =
              group.key === "services"
                ? SERVICE_PILLARS.flatMap((p) => p.links)
                : group.key === "ai"
                ? AI_ITEMS.map((i) => ({ label: i.title, href: i.href }))
                : group.key === "industries"
                ? INDUSTRY_ITEMS.map((i) => ({ label: i.title, href: i.href }))
                : COMPANY_ITEMS.map((i) => ({ label: i.title, href: i.href }));

            return (
              <div key={group.key} className="border-b border-[#F3F4F6] pb-2">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(isOpen ? null : group.key)}
                  className="w-full flex items-center justify-between py-2.5 px-2 text-[15px] font-semibold text-[#111827] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    {group.dot && <span className="w-2 h-2 rounded-full bg-[#2563EB]" />}
                    {group.label}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#6B7280] transition-transform ${
                      isOpen ? "rotate-180 text-[#2563EB]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pl-3 pr-1 pb-2 space-y-1">
                    {links.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1.5 px-2.5 rounded-lg text-[13.5px] text-[#4B5563] hover:text-[#2563EB] hover:bg-[#EFF6FF]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex flex-col gap-1.5 pt-1">
            <Link
              href="/live-demo"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-2 text-[15px] font-semibold text-[#2563EB] flex items-center gap-2"
            >
              <span>Live Demo</span>
              <span className="px-1.5 py-0.5 rounded-md bg-[#FFF7ED] border border-[#FED7AA] text-[#EA580C] text-[10px] font-semibold">
                New
              </span>
            </Link>
            <Link
              href="/portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-2 text-[15px] font-semibold text-[#111827] hover:text-[#2563EB]"
            >
              Case Studies
            </Link>
            <Link
              href="/process"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-2 text-[15px] font-semibold text-[#111827] hover:text-[#2563EB]"
            >
              How We Work
            </Link>
          </div>

          <div className="pt-3 grid grid-cols-2 gap-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl border border-[#D1FAE5] bg-[#EFFBF4] text-[#047857] text-[13.5px] font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#2563EB] text-white text-[13.5px] font-semibold"
            >
              <span>Start Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
