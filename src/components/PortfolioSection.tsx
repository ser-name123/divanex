"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { portfolioProjects as seedPortfolio, type PortfolioProject } from "@/data/portfolio";
import {
  Search,
  X,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface PortfolioSectionProps {
  items?: PortfolioProject[];
  isHome?: boolean;
  detailSlugs?: string[];
}

const GRADIENT_STYLES = [
  "linear-gradient(135deg, #2563EB 0%, #1E3A8A 100%)",
  "linear-gradient(135deg, #059669 0%, #064E3B 100%)",
  "linear-gradient(135deg, #7C3AED 0%, #312E81 100%)",
  "linear-gradient(135deg, #EA580C 0%, #7C2D12 100%)",
  "linear-gradient(135deg, #0284C7 0%, #0C4A6E 100%)",
  "linear-gradient(135deg, #0F766E 0%, #111827 100%)",
];

export default function PortfolioSection({
  items,
  isHome = false,
  detailSlugs,
}: PortfolioSectionProps) {
  const allProjects = items && items.length > 0 ? items : seedPortfolio;
  const detailSet = useMemo(() => new Set(detailSlugs ?? []), [detailSlugs]);

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of allProjects) {
      map.set(p.category, (map.get(p.category) ?? 0) + 1);
    }
    return ["All", ...Array.from(map.keys())];
  }, [allProjects]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(9);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((p) => {
      if (activeCategory !== "All" && p.category !== activeCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allProjects, activeCategory, query]);

  const displayed = isHome ? filtered.slice(0, 6) : filtered.slice(0, visibleCount);
  const hasMore = !isHome && visibleCount < filtered.length;

  return (
    <div id="portfolio" className="relative bg-white scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-[740px]">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FEATURED CLIENT WORK • {allProjects.length} SHIPPED SYSTEMS</span>
            </div>
            <h2
              className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.16] text-[#111827] mb-3"
              style={{ color: "#111827" }}
            >
              Client Case Studies &amp; Digital Platforms
            </h2>
            <p className="text-[15.5px] text-[#4B5563]">
              Production platforms engineered for high-growth startups, healthcare providers, and
              global enterprises—delivered with 100% source code ownership.
            </p>
          </div>

          {!isHome && (
            <div className="relative w-full lg:w-[340px] shrink-0">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(9);
                }}
                placeholder="Search projects, industries or stack..."
                aria-label="Search portfolio projects"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] bg-[#F9FAFB] focus:bg-white text-[14px] text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111827] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Category Filter Pills (Swipeable on mobile) */}
        {!isHome && (
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 mb-9 overflow-x-auto scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              const count =
                cat === "All"
                  ? allProjects.length
                  : allProjects.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setVisibleCount(9);
                  }}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)]"
                      : "bg-white border-[#E5E7EB] text-[#374151] hover:border-[#BFDBFE] hover:bg-[#EFF6FF]/60 hover:text-[#2563EB]"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* 3-Column Portfolio Grid */}
        {displayed.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-12 text-center">
            <p className="text-[15px] text-[#4B5563] mb-4">
              No projects matched “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-[13.5px] font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayed.map((project, idx) => {
              const hasCaseStudy = detailSet.has(project.id);
              const bgGrad = GRADIENT_STYLES[idx % GRADIENT_STYLES.length];
              return (
                <article
                  key={project.id}
                  className="group bg-white rounded-[20px] border border-[#E5E7EB] hover:border-[#BFDBFE] overflow-hidden shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_18px_44px_rgba(37,99,235,0.12)] transition-all duration-200 hover:-translate-y-1 flex flex-col"
                >
                  {/* Visual Impact Preview Header */}
                  <div
                    className="relative h-[184px] p-5 flex flex-col justify-between overflow-hidden"
                    style={{ background: bgGrad }}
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

                    {project.imageUrl && (
                      <>
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} — ${project.clientSubtitle}`}
                          loading="lazy"
                          width={640}
                          height={368}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        {/* Scrim so the badges and impact metric stay legible over any screenshot. */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#050B1E]/85 via-[#050B1E]/25 to-[#050B1E]/40"
                        />
                      </>
                    )}

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-white text-[#111827] text-[11px] font-semibold shadow-xs">
                        {project.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#050B1E]/65 backdrop-blur-xs text-white text-[11px] font-medium border border-white/15">
                        {project.clientSubtitle}
                      </span>
                    </div>

                    <div className="relative z-10 rounded-xl bg-[#050B1E]/75 backdrop-blur-md border border-white/15 p-3.5 text-white shadow-lg">
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <div className="text-[20px] font-semibold text-white leading-none">
                            {project.impactMetric}
                          </div>
                          <div className="text-[11px] text-[#CBD5E1] mt-1">
                            {project.impactLabel}
                          </div>
                        </div>
                        {hasCaseStudy && (
                          <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-[#10B981]/20 text-[#6EE7B7] border border-[#10B981]/30 shrink-0">
                            Case Study
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <h3
                        className="text-[20px] text-[#111827] group-hover:text-[#2563EB] transition-colors mb-1.5"
                        style={{ color: "#111827" }}
                      >
                        {project.title}
                      </h3>
                      <p className="text-[13px] font-medium text-[#2563EB] mb-2.5">
                        {project.tagline}
                      </p>
                      <p className="text-[13.5px] text-[#4B5563] leading-relaxed line-clamp-3 mb-4">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-md bg-[#F3F4F6] text-[#374151] text-[11.5px] font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#F3F4F6] flex items-center justify-between gap-2">
                      {hasCaseStudy ? (
                        <Link
                          href={`/portfolio/${project.id}`}
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                        >
                          <span>Read Full Case Study</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      ) : (
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#374151] hover:text-[#2563EB]"
                        >
                          <span>Build Similar Platform</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      )}
                      <span className="text-[11px] font-medium text-[#059669] inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Shipped
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Load More */}
        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 9)}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#1D4ED8] text-[14px] font-semibold transition-all cursor-pointer"
            >
              <span>Load More Projects</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#2563EB] text-white text-[11.5px]">
                +{Math.min(9, filtered.length - visibleCount)} more
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
