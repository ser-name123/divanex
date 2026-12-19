"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { whatsappUrl } from "@/lib/contactLinks";
import {
  LIVE_DEMOS,
  DEMO_CATEGORIES,
  type DemoCategory,
  type LiveDemoItem,
} from "@/data/liveDemos";
import {
  Search,
  Sparkles,
  Flame,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Phone,
  Video,
  Building2,
  ChevronDown,
  X,
  ShieldCheck,
  Clock,
  Layers,
  Code2,
  Loader2,
  AlertCircle,
  MessageCircle,
  SlidersHorizontal,
} from "lucide-react";

const PAGE_SIZE = 9;

const DEMO_FAQS = [
  {
    q: "What are Divanex Ready-to-Launch Solutions?",
    a: "They are production-hardened software platforms we have already architected and shipped across industries like Food Delivery, Hospital HMIS, Coliving SaaS, EV Charging, Enterprise ERP, and AI CRM. Instead of spending 6–9 months building foundational modules from scratch, we white-label, customize, and deploy them under your brand in days.",
  },
  {
    q: "Do we get 100% source code & IP ownership?",
    a: "Yes — unlike SaaS subscriptions or revenue-share platforms, every ready-to-launch solution from Divanex includes 100% source code transfer, your own GitHub repository, your own cloud deployment (AWS/GCP), and zero recurring per-seat licence fees.",
  },
  {
    q: "How quickly can we go live?",
    a: "Standard white-label deployments with your branding, payment gateways, and domain launch in 7–14 days. Projects with deep custom workflows or third-party ERP/hardware integrations typically launch in 2–4 weeks via transparent sprints.",
  },
  {
    q: "Can you customize features, UI, and integrations?",
    a: "Completely. Our engineers tailor the UI/UX, business logic, tax/GST rules, regional payment rails (Stripe, Razorpay, UPI, PayTabs), WhatsApp bots, and AI workflows to match how your business actually operates.",
  },
  {
    q: "How does the live demo walkthrough work?",
    a: "Click any product card to inspect its architecture, deliverables, and Build-vs-Buy comparison, then request a live walkthrough. A senior engineer will share a live staging environment over a 30-minute video call and walk through admin, customer, and mobile flows.",
  },
  {
    q: "What post-launch support & maintenance is included?",
    a: "Every deployment includes handover documentation, team training, bug-fix warranty, and optional 24/7 production hypercare with SLA monitoring, OS updates, and feature sprints as you scale.",
  },
];

const QUOTE_CHECKLIST = [
  "Live staging walkthrough within 24 working hours",
  "Fixed milestone estimate & 14-day sprint roadmap",
  "Day-1 100% source code & IP transfer — zero lock-in",
  "Full UI/UX branding & custom workflow modifications",
  "Zero per-seat licence fees as your team scales",
  "SOC 2, ISO 27001, HIPAA & ABDM-ready cloud architecture",
  "Direct Slack access to senior engineers (10+ yrs exp)",
  "30-day free post-launch bug fixes & 24/7 escalations",
];

export default function LiveDemoClient() {
  const router = useRouter();
  const siteConfig = useSiteConfig();
  const waHref = whatsappUrl(siteConfig);

  const [activeCategory, setActiveCategory] = useState<DemoCategory>("All Solutions");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedDemo, setSelectedDemo] = useState<LiveDemoItem | null>(null);
  const [modalTab, setModalTab] = useState<"inside" | "compare" | "deliverables">("inside");
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Quote Form State
  const [quoteData, setQuoteData] = useState({
    name: "",
    email: "",
    phone: "",
    solution: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const filteredDemos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LIVE_DEMOS.filter((item) => {
      const matchesCat =
        activeCategory === "All Solutions"
          ? true
          : activeCategory === "Latest"
          ? item.badge === "Latest"
          : activeCategory === "Trending"
          ? item.badge === "Trending"
          : item.category === activeCategory;

      if (!matchesCat) return false;
      if (!q) return true;

      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.platform.toLowerCase().includes(q) ||
        item.features.some((f) => f.toLowerCase().includes(q)) ||
        item.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const displayedDemos = filteredDemos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredDemos.length;

  const handleCategoryChange = (cat: DemoCategory) => {
    setActiveCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  const handleRequestDemoFor = (demoTitle: string) => {
    setSelectedDemo(null);
    setQuoteData((prev) => ({
      ...prev,
      solution: demoTitle,
      message:
        prev.message ||
        `Hi Divanex team, I'd like to schedule a live walkthrough and pricing estimate for the "${demoTitle}" solution.`,
    }));
    setTimeout(() => {
      document.getElementById("request-demo")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quoteData.name,
          email: quoteData.email,
          phone: quoteData.phone,
          service: quoteData.solution
            ? `Live Demo Request: ${quoteData.solution}`
            : "Live Demo Showcase Inquiry",
          budget: "Ready-to-Launch Solution",
          timeline: "7–14 Days Quick Launch",
          message: quoteData.message,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        const ref = typeof data.inquiryId === "string" ? data.inquiryId : "";
        router.push(
          `/thank-you?kind=contact${ref ? `&ref=${encodeURIComponent(ref)}` : ""}`
        );
        return;
      }

      setFormError(data.error || "Could not submit request. Please try again or WhatsApp us.");
    } catch {
      setFormError("Network error. Please check your connection or message us on WhatsApp.");
    }

    setSubmitting(false);
  };

  const featuredSix = LIVE_DEMOS.slice(0, 6);

  return (
    <div className="relative min-h-screen bg-white text-[#111827] selection:bg-[#2563EB] selection:text-white overflow-x-hidden">
      <Navbar />

      <main>
        <div>
          {/* 1. HERO SECTION — Dark Cosmic Navy Asymmetric 2-Col Showcase */}
          <section className="relative bg-[#050B1E] text-white overflow-hidden">
            {/* Subtle Cosmic Glow + Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 60% 50% at 22% 20%, rgba(37,99,235,0.34), transparent 70%), radial-gradient(ellipse 45% 45% at 85% 75%, rgba(16,185,129,0.18), transparent 65%), radial-gradient(ellipse 40% 40% at 70% 15%, rgba(249,115,22,0.12), transparent 65%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "34px 34px",
              }}
            />

            <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 lg:pt-40 pb-14 sm:pb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Column: Copy + Dual CTAs + Trust Pills */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-[2px] bg-[#F97316]" />
                    <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#FB923C]">
                      LIVE DEMO SHOWCASE
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-[12px] font-medium text-[#CBD5E1] mb-5">
                    <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
                    <span>Ready-To-Launch White-Label Digital Products</span>
                  </div>

                  <h1
                    className="text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.12] tracking-[-0.025em] text-white mb-5"
                    style={{ color: "#FFFFFF" }}
                  >
                    Production-Ready{" "}
                    <span className="bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#34D399] bg-clip-text text-transparent">
                      Software Products
                    </span>{" "}
                    Built for Fast Launch
                  </h1>

                  <p className="text-[15.5px] sm:text-[17px] leading-[1.7] text-[#CBD5E1] max-w-[640px] mb-8">
                    Launch scalable, secure, and 100% customizable platforms across SaaS, AI,
                    Healthcare HMIS, Food Delivery, EV Mobility &amp; ERP — delivered in days with
                    complete source code ownership.
                  </p>

                  {/* Dual CTAs */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 mb-8">
                    <a
                      href="#solutions-catalog"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-semibold shadow-[0_8px_24px_rgba(37,99,235,0.4)] transition-all"
                    >
                      <span>Explore Live Demos</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="#request-demo"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/25 text-white text-[14.5px] font-medium backdrop-blur-xs transition-all"
                    >
                      <span>Book Free Walkthrough</span>
                    </a>
                  </div>

                  {/* 4 Trust Value Pills */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    {[
                      "7–14 Day Quick Launch",
                      "100% Source Code & IP",
                      "Zero Per-Seat Fees",
                      "SOC 2 & HIPAA-Ready",
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-[12px] text-[#CBD5E1]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#34D399]" />
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Featured Live Demos Interactive Glass Stack */}
                <div className="lg:col-span-5">
                  <div className="rounded-[24px] bg-white/[0.04] border border-white/12 p-5 sm:p-6 backdrop-blur-md shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                        FEATURED LIVE DEMOS
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#2563EB]/25 border border-[#3B82F6]/35 text-[11px] font-semibold text-[#93C5FD]">
                        {LIVE_DEMOS.length} Ready Suites
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {featuredSix.map((item, idx) => {
                        const dotColors = [
                          "bg-[#3B82F6]",
                          "bg-[#10B981]",
                          "bg-[#A855F7]",
                          "bg-[#F97316]",
                          "bg-[#34D399]",
                          "bg-[#60A5FA]",
                        ];
                        return (
                          <button
                            key={item.slug}
                            type="button"
                            onClick={() => {
                              setModalTab("inside");
                              setSelectedDemo(item);
                            }}
                            className="w-full group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] hover:border-[#3B82F6]/50 text-left transition-all cursor-pointer"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                                  dotColors[idx % dotColors.length]
                                }`}
                              />
                              <span className="text-[14px] font-medium text-white group-hover:text-[#93C5FD] truncate">
                                {item.title}
                              </span>
                            </div>
                            <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-medium text-[#CBD5E1] shrink-0">
                              {item.platform}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-[12.5px]">
                      <span className="text-[#94A3B8]">Click any suite to preview</span>
                      <a
                        href="#solutions-catalog"
                        className="text-[#60A5FA] hover:text-white font-semibold inline-flex items-center gap-1"
                      >
                        View all {LIVE_DEMOS.length} suites <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom 4-Stat KPI Strip */}
              <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { value: `${LIVE_DEMOS.length}+`, label: "READY-TO-LAUNCH SUITES" },
                  { value: "7–14 Days", label: "AVERAGE GO-LIVE TIME" },
                  { value: "100%", label: "SOURCE CODE & IP OWNERSHIP" },
                  { value: "0%", label: "REVENUE SHARE OR SEAT FEES" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-[28px] sm:text-[34px] font-medium text-white leading-none">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#94A3B8] mt-2">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 2. FILTER BAR + 3-COLUMN LIVE DEMO CATALOG */}
          <section
            id="solutions-catalog"
            className="relative bg-white scroll-mt-20"
          >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
              {/* Top Search + Category Filter Strip */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-1.5">
                    INTERACTIVE CATALOG
                  </div>
                  <h2
                    className="text-[28px] sm:text-[36px] text-[#111827] leading-tight"
                    style={{ color: "#111827" }}
                  >
                    Explore Ready-Made Digital Solutions
                  </h2>
                </div>

                {/* Live Search Input */}
                <div className="relative w-full lg:w-[360px]">
                  <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    placeholder="Search food, HMIS, ERP, AI, Flutter..."
                    aria-label="Search live demos"
                    className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] bg-[#F9FAFB] focus:bg-white text-[14px] text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111827] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Horizontally Scrollable Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none">
                {DEMO_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer border ${
                        isActive
                          ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)]"
                          : "bg-white border-[#E5E7EB] text-[#374151] hover:border-[#BFDBFE] hover:bg-[#EFF6FF]/60 hover:text-[#2563EB]"
                      }`}
                    >
                      {cat === "Latest" && <Sparkles className="w-3.5 h-3.5" />}
                      {cat === "Trending" && <Flame className="w-3.5 h-3.5" />}
                      {cat === "All Solutions" && <SlidersHorizontal className="w-3.5 h-3.5" />}
                      <span>{cat}</span>
                    </button>
                  );
                })}
              </div>

              {/* Live Item Counter */}
              <div className="text-[13.5px] text-[#6B7280] mb-8">
                Showing{" "}
                <span className="font-semibold text-[#2563EB]">{displayedDemos.length}</span> of{" "}
                <span className="font-semibold text-[#111827]">{filteredDemos.length}</span>{" "}
                ready-to-launch solutions
              </div>

              {/* 3-Column Demo Cards Grid */}
              {displayedDemos.length === 0 ? (
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-12 text-center">
                  <p className="text-[16px] text-[#4B5563] mb-4">
                    No ready-made solutions matched “{searchQuery}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("All Solutions");
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-[13.5px] font-semibold cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedDemos.map((demo) => (
                    <article
                      key={demo.slug}
                      onClick={() => {
                        setModalTab("inside");
                        setSelectedDemo(demo);
                      }}
                      className="group bg-white rounded-[20px] border border-[#E5E7EB] hover:border-[#BFDBFE] overflow-hidden shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_18px_44px_rgba(37,99,235,0.12)] transition-all duration-200 hover:-translate-y-1 flex flex-col cursor-pointer"
                    >
                      {/* Top Visual Device / UI Preview Banner */}
                      <div
                        className="relative h-[196px] p-5 flex flex-col justify-between overflow-hidden"
                        style={{
                          background: `linear-gradient(135deg, ${demo.accentFrom} 0%, ${demo.accentTo} 100%)`,
                        }}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-20"
                          style={{
                            backgroundImage:
                              "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
                            backgroundSize: "18px 18px",
                          }}
                        />

                        {/* Top Badge Row */}
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <div>
                            {demo.badge === "Latest" && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#2563EB] text-[11px] font-semibold shadow-xs">
                                <Sparkles className="w-3 h-3" /> Latest
                              </span>
                            )}
                            {demo.badge === "Trending" && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#EA580C] text-[11px] font-semibold shadow-xs">
                                <Flame className="w-3 h-3" /> Trending
                              </span>
                            )}
                          </div>

                          <span className="px-2.5 py-1 rounded-full bg-[#050B1E]/65 backdrop-blur-xs text-white text-[11px] font-medium border border-white/15">
                            {demo.platform}
                          </span>
                        </div>

                        {/* Stylized Live UI Window Preview */}
                        <div className="relative z-10 rounded-xl bg-[#050B1E]/75 backdrop-blur-md border border-white/15 p-3.5 text-white shadow-lg group-hover:scale-[1.02] transition-transform duration-300">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#EF4444]/80" />
                              <span className="w-2 h-2 rounded-full bg-[#F59E0B]/80" />
                              <span className="w-2 h-2 rounded-full bg-[#10B981]/80" />
                            </div>
                            <span className="text-[10px] font-mono text-[#93C5FD]">
                              Go-Live: {demo.launchTime}
                            </span>
                          </div>
                          <div className="flex items-end justify-between gap-2">
                            <div>
                              <div className="text-[18px] font-semibold text-white leading-none">
                                {demo.metricValue}
                              </div>
                              <div className="text-[11px] text-[#CBD5E1] mt-1">
                                {demo.metricLabel}
                              </div>
                            </div>
                            <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-[#10B981]/20 text-[#6EE7B7] border border-[#10B981]/30">
                              White-Label
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6 flex flex-col flex-1 justify-between">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-1.5">
                            {demo.category}
                          </div>
                          <h3
                            className="text-[19px] leading-snug text-[#111827] group-hover:text-[#2563EB] transition-colors mb-2"
                            style={{ color: "#111827" }}
                          >
                            {demo.title}
                          </h3>
                          <p className="text-[13.5px] text-[#4B5563] leading-relaxed line-clamp-2 mb-4">
                            {demo.description}
                          </p>

                          {/* 3 Capability Chips */}
                          <div className="flex flex-wrap gap-1.5 mb-5">
                            {demo.features.map((feat) => (
                              <span
                                key={feat}
                                className="px-2.5 py-1 rounded-lg bg-[#F3F4F6] text-[#374151] text-[11.5px] font-medium"
                              >
                                {feat}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Footer Row: Live Demo Cue + 2 Tech Stack Pills */}
                        <div className="pt-4 border-t border-[#F3F4F6] flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#111827] group-hover:text-[#2563EB] transition-colors">
                            <span>Live Demo</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </span>

                          <div className="flex items-center gap-1.5">
                            {demo.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-0.5 rounded-md bg-[#FFF7ED] border border-[#FFEDD5] text-[#C2410C] text-[11px] font-medium"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Load More Button */}
              {filteredDemos.length > PAGE_SIZE && (
                <div className="mt-10 text-center">
                  {hasMore ? (
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#1D4ED8] text-[14px] font-semibold transition-all cursor-pointer"
                    >
                      <span>Load More Solutions</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#2563EB] text-white text-[11.5px]">
                        +{Math.min(PAGE_SIZE, filteredDemos.length - visibleCount)} more
                      </span>
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EFFBF4] border border-[#D1FAE5] text-[#047857] text-[13px] font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      All {filteredDemos.length} solutions loaded
                    </span>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* 3. PREFER TO TALK DIRECTLY? — 3 Consultation Cards */}
          <section className="relative bg-[#F8FAFF] border-y border-[#E5E7EB]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
              <div className="text-center max-w-[720px] mx-auto mb-12">
                <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
                  DIRECT ENGINEER ACCESS
                </div>
                <h2
                  className="text-[30px] sm:text-[38px] text-[#111827] mb-3"
                  style={{ color: "#111827" }}
                >
                  Prefer to Talk Directly?
                </h2>
                <p className="text-[15.5px] text-[#4B5563]">
                  Skip sales decks — speak directly with a Divanex architect to test a live staging
                  environment tailored to your business.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    icon: Phone,
                    title: "Quick 15-Min Discovery Call",
                    desc: "Rapid scope check, launch timeline, and transparent fixed pricing estimate.",
                    cta: "Schedule Quick Call",
                    href: "#request-demo",
                    highlight: false,
                  },
                  {
                    icon: Video,
                    title: "30-Min Live Screen-Share Demo",
                    desc: "Full walkthrough of customer apps, admin dashboards, and source code architecture.",
                    cta: "Book Live Walkthrough",
                    href: "#request-demo",
                    highlight: true,
                  },
                  {
                    icon: Building2,
                    title: "Jaipur HQ & Global Desks",
                    desc: "Vaishali Nagar Jaipur HQ + regional desks in Hong Kong, Dubai Media City & Newmarket, Canada.",
                    cta: "Chat on WhatsApp",
                    href: waHref,
                    external: true,
                    highlight: false,
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className={`rounded-[20px] p-7 bg-white border transition-all duration-200 flex flex-col justify-between ${
                        card.highlight
                          ? "border-[#2563EB] shadow-[0_14px_40px_rgba(37,99,235,0.12)]"
                          : "border-[#E5E7EB] hover:border-[#BFDBFE] shadow-[0_6px_24px_rgba(15,23,42,0.04)]"
                      }`}
                    >
                      <div>
                        <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center mb-5">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3
                          className="text-[20px] text-[#111827] mb-2"
                          style={{ color: "#111827" }}
                        >
                          {card.title}
                        </h3>
                        <p className="text-[14px] text-[#4B5563] leading-relaxed mb-6">
                          {card.desc}
                        </p>
                      </div>

                      {card.external ? (
                        <a
                          href={card.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#EFFBF4] hover:bg-[#10B981] border border-[#D1FAE5] text-[#047857] hover:text-white text-[14px] font-semibold transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>{card.cta}</span>
                        </a>
                      ) : (
                        <a
                          href={card.href}
                          className={`inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-[14px] font-semibold transition-colors ${
                            card.highlight
                              ? "bg-[#050B1E] hover:bg-[#2563EB] text-white"
                              : "bg-[#F3F4F6] hover:bg-[#2563EB] text-[#111827] hover:text-white"
                          }`}
                        >
                          <span>{card.cta}</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 4. SPLIT DARK NAVY QUOTE & LIVE DEMO REQUEST SECTION */}
          <section
            id="request-demo"
            className="relative bg-[#071024] text-white overflow-hidden scroll-mt-20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 15% 20%, rgba(37,99,235,0.28), transparent 55%), radial-gradient(circle at 85% 80%, rgba(249,115,22,0.16), transparent 55%)",
              }}
            />

            <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Column: Checklist */}
                <div className="lg:col-span-6">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA] mb-3">
                    FREE DEMO &amp; ESTIMATE
                  </div>
                  <h2
                    className="text-[32px] sm:text-[42px] leading-[1.15] text-white mb-4"
                    style={{ color: "#FFFFFF" }}
                  >
                    Get a Live Demo &amp; Custom Project Quote
                  </h2>
                  <p className="text-[15.5px] text-[#CBD5E1] leading-relaxed mb-8 max-w-[560px]">
                    Tell us which ready-to-launch platform fits your vision. You’ll receive a live
                    staging demo link, customization roadmap, and fixed-price quote within 24 hours.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {QUOTE_CHECKLIST.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-[14px] text-[#E2E8F0]">
                        <CheckCircle2 className="w-4 h-4 text-[#34D399] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Floating White Form Card */}
                <div className="lg:col-span-6">
                  <div className="bg-white rounded-[24px] p-7 sm:p-9 text-[#111827] shadow-[0_24px_70px_rgba(0,0,0,0.4)]">
                    <h3
                      className="text-[22px] text-[#111827] mb-1.5"
                      style={{ color: "#111827" }}
                    >
                      Request Your Live Walkthrough
                    </h3>
                    <p className="text-[13.5px] text-[#6B7280] mb-6">
                      No spam, no obligation — direct reply from a Divanex architect.
                    </p>

                    {formError && (
                      <div className="mb-5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-[13.5px] text-[#B91C1C] flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <form onSubmit={handleQuoteSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="demo-name"
                            className="block text-[12px] font-medium text-[#4B5563] mb-1"
                          >
                            Your Name *
                          </label>
                          <input
                            id="demo-name"
                            name="name"
                            type="text"
                            required
                            value={quoteData.name}
                            onChange={(e) =>
                              setQuoteData((prev) => ({ ...prev, name: e.target.value }))
                            }
                            placeholder="Aarav Sharma"
                            className="w-full rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] px-3.5 py-2.5 text-[14px] outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="demo-email"
                            className="block text-[12px] font-medium text-[#4B5563] mb-1"
                          >
                            Email Address *
                          </label>
                          <input
                            id="demo-email"
                            name="email"
                            type="email"
                            required
                            value={quoteData.email}
                            onChange={(e) =>
                              setQuoteData((prev) => ({ ...prev, email: e.target.value }))
                            }
                            placeholder="you@company.com"
                            className="w-full rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] px-3.5 py-2.5 text-[14px] outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="demo-phone"
                            className="block text-[12px] font-medium text-[#4B5563] mb-1"
                          >
                            Phone / WhatsApp
                          </label>
                          <input
                            id="demo-phone"
                            name="phone"
                            type="tel"
                            value={quoteData.phone}
                            onChange={(e) =>
                              setQuoteData((prev) => ({ ...prev, phone: e.target.value }))
                            }
                            placeholder="+91 98765 43210"
                            className="w-full rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] px-3.5 py-2.5 text-[14px] outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="demo-solution"
                            className="block text-[12px] font-medium text-[#4B5563] mb-1"
                          >
                            Select Solution
                          </label>
                          <select
                            id="demo-solution"
                            name="solution"
                            value={quoteData.solution}
                            onChange={(e) =>
                              setQuoteData((prev) => ({ ...prev, solution: e.target.value }))
                            }
                            className="w-full rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] px-3.5 py-2.5 text-[14px] bg-white outline-none cursor-pointer"
                          >
                            <option value="">Choose a ready-to-launch suite</option>
                            {LIVE_DEMOS.map((d) => (
                              <option key={d.slug} value={d.title}>
                                {d.title}
                              </option>
                            ))}
                            <option value="Custom Software / Bespoke Build">
                              Custom Software / Bespoke Build
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="demo-message"
                          className="block text-[12px] font-medium text-[#4B5563] mb-1"
                        >
                          Project Details &amp; Customizations *
                        </label>
                        <textarea
                          id="demo-message"
                          name="message"
                          required
                          rows={3}
                          value={quoteData.message}
                          onChange={(e) =>
                            setQuoteData((prev) => ({ ...prev, message: e.target.value }))
                          }
                          placeholder="Share your target launch date, custom features, or integrations..."
                          className="w-full rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] px-3.5 py-2.5 text-[14px] outline-none resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 text-white text-[15px] font-semibold shadow-[0_8px_24px_rgba(249,115,22,0.32)] transition-all cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting Request...</span>
                          </>
                        ) : (
                          <>
                            <span>Request Free Live Demo</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. FAQ ACCORDION */}
          <section className="relative bg-white">
            <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
              <div className="text-center mb-12">
                <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
                  COMMON QUESTIONS
                </div>
                <h2
                  className="text-[30px] sm:text-[38px] text-[#111827]"
                  style={{ color: "#111827" }}
                >
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3">
                {DEMO_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className={`rounded-2xl border transition-colors ${
                        isOpen
                          ? "border-[#BFDBFE] bg-[#F8FAFF]"
                          : "border-[#E5E7EB] bg-white hover:border-[#D1D5DB]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-left cursor-pointer"
                      >
                        <span className="text-[15.5px] font-medium text-[#111827]">{faq.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#2563EB]" : "text-[#6B7280]"
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-[14.5px] text-[#4B5563] leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />

      {/* INTERACTIVE LIVE DEMO PREVIEW MODAL */}
      {selectedDemo && (
        <div
          className="fixed inset-0 z-[70] bg-[#050B1E]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedDemo(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="anim-pop-in bg-white rounded-[24px] max-w-[820px] w-full max-h-[90vh] overflow-y-auto shadow-[0_32px_90px_rgba(0,0,0,0.45)] border border-[#E5E7EB]"
          >
            {/* Modal Header Banner */}
            <div
              className="relative p-6 sm:p-8 text-white"
              style={{
                background: `linear-gradient(135deg, ${selectedDemo.accentFrom} 0%, ${selectedDemo.accentTo} 100%)`,
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedDemo(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11.5px] font-semibold">
                  {selectedDemo.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#050B1E]/55 text-[11.5px] font-medium">
                  {selectedDemo.platform}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#10B981]/25 text-[#6EE7B7] text-[11.5px] font-semibold">
                  <Clock className="w-3.5 h-3.5" /> Launch in {selectedDemo.launchTime}
                </span>
              </div>

              <h3
                className="text-[24px] sm:text-[30px] text-white mb-2"
                style={{ color: "#FFFFFF" }}
              >
                {selectedDemo.title}
              </h3>
              <p className="text-[14.5px] text-white/85 max-w-[620px]">{selectedDemo.tagline}</p>

              {/* Quick KPI Bar */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                <div className="rounded-xl bg-[#050B1E]/45 border border-white/15 p-3">
                  <div className="text-[18px] font-semibold text-white">
                    {selectedDemo.metricValue}
                  </div>
                  <div className="text-[11px] text-white/75">{selectedDemo.metricLabel}</div>
                </div>
                <div className="rounded-xl bg-[#050B1E]/45 border border-white/15 p-3">
                  <div className="text-[18px] font-semibold text-white">100%</div>
                  <div className="text-[11px] text-white/75">Source Code &amp; IP</div>
                </div>
                <div className="rounded-xl bg-[#050B1E]/45 border border-white/15 p-3">
                  <div className="text-[18px] font-semibold text-white">
                    {selectedDemo.launchTime}
                  </div>
                  <div className="text-[11px] text-white/75">White-Label Go-Live</div>
                </div>
              </div>
            </div>

            {/* Modal Interactive Tabs */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E7EB] pb-4 mb-6">
                {(
                  [
                    { id: "inside", label: "What’s Inside", icon: Layers },
                    { id: "deliverables", label: "Deliverables & Tech", icon: Code2 },
                    { id: "compare", label: "Build vs Ready-to-Launch", icon: ShieldCheck },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  const active = modalTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setModalTab(t.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#2563EB] text-white"
                          : "bg-[#F3F4F6] text-[#374151] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {modalTab === "inside" && (
                <div className="space-y-5">
                  <p className="text-[14.5px] text-[#4B5563] leading-relaxed">
                    {selectedDemo.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedDemo.whatsInside.map((item) => (
                      <div
                        key={item}
                        className="rounded-xl bg-[#F8FAFF] border border-[#DBEAFE] p-3.5 flex items-start gap-2.5 text-[13.5px] text-[#1F2937]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#6B7280] mr-1">
                      Ideal For:
                    </span>
                    {selectedDemo.idealFor.map((persona) => (
                      <span
                        key={persona}
                        className="px-3 py-1 rounded-full bg-[#EFFBF4] border border-[#D1FAE5] text-[#047857] text-[12px] font-medium"
                      >
                        {persona}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {modalTab === "deliverables" && (
                <div className="space-y-5">
                  <div>
                    <div className="text-[12px] font-semibold uppercase tracking-wider text-[#6B7280] mb-3">
                      INCLUDED DELIVERABLES
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedDemo.deliverables.map((d) => (
                        <div
                          key={d}
                          className="rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 flex items-center gap-2.5 text-[13.5px] font-medium text-[#111827]"
                        >
                          <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#6B7280] mr-1">
                      Core Stack:
                    </span>
                    {[...selectedDemo.techStack, "PostgreSQL", "AWS / GCP", "Docker CI/CD"].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-[#FFF7ED] border border-[#FFEDD5] text-[#C2410C] text-[12px] font-medium"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}

              {modalTab === "compare" && (
                <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
                <div className="min-w-[460px] text-[13.5px]">
                  <div className="grid grid-cols-3 bg-[#F8FAFF] border-b border-[#E5E7EB] font-semibold text-[#111827]">
                    <div className="p-3.5">Factor</div>
                    <div className="p-3.5 text-[#6B7280]">Build from Scratch</div>
                    <div className="p-3.5 text-[#2563EB]">Divanex Ready-to-Launch</div>
                  </div>
                  {[
                    ["Time to Market", "5–9 Months", selectedDemo.launchTime],
                    ["Engineering Risk", "High (untested flows)", "Production-proven core"],
                    ["Source Code & IP", "Owned", "100% Owned + Zero Seat Fees"],
                    ["Customizability", "Full", "Full UI, API & Workflow Control"],
                  ].map(([factor, scratch, ready]) => (
                    <div
                      key={factor}
                      className="grid grid-cols-3 border-b last:border-b-0 border-[#F3F4F6]"
                    >
                      <div className="p-3.5 font-medium text-[#111827]">{factor}</div>
                      <div className="p-3.5 text-[#6B7280]">{scratch}</div>
                      <div className="p-3.5 font-semibold text-[#059669]">{ready}</div>
                    </div>
                  ))}
                </div>
                </div>
              )}

              {/* Modal Bottom Action Bar */}
              <div className="mt-7 pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/portfolio"
                  className="text-[13.5px] font-semibold text-[#4B5563] hover:text-[#2563EB]"
                >
                  Explore Related Case Studies →
                </Link>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedDemo(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#D1D5DB] text-[#374151] text-[13.5px] font-medium hover:bg-[#F3F4F6] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRequestDemoFor(selectedDemo.title)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold shadow-[0_8px_20px_rgba(37,99,235,0.28)] cursor-pointer"
                  >
                    <span>Book Live Walkthrough</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
