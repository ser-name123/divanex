"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { techStackData, getTechSlug, type TechItem } from "@/data/techStack";
import { Search, X, ArrowUpRight, Cpu } from "lucide-react";

const CATEGORY_LABELS: Record<string, string> = {
  all: "All Technologies",
  frontend: "Frontend",
  backend: "Backend",
  ai: "AI & LLMs",
  mobile: "Mobile",
  database: "Database",
  devops: "Cloud & DevOps",
  php: "PHP / Laravel",
  cms: "CMS & Commerce",
  security: "Security",
};

const TINTS = [
  { bg: "bg-[#EFF6FF]", text: "text-[#2563EB]", border: "border-[#DBEAFE]" },
  { bg: "bg-[#EFFBF4]", text: "text-[#059669]", border: "border-[#D1FAE5]" },
  { bg: "bg-[#FFF7ED]", text: "text-[#EA580C]", border: "border-[#FFEDD5]" },
  { bg: "bg-[#F5F3FF]", text: "text-[#7C3AED]", border: "border-[#EDE9FE]" },
];

export default function TechStackGrid({
  items,
  isHome = false,
}: {
  items?: TechItem[];
  isHome?: boolean;
}) {
  const catalog = items && items.length > 0 ? items : techStackData;
  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const present = new Set(catalog.map((t) => t.category));
    return ["all", ...Object.keys(CATEGORY_LABELS).filter((k) => k !== "all" && present.has(k as TechItem["category"]))];
  }, [catalog]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((t) => {
      if (activeCat !== "all" && t.category !== activeCat) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        (t.useCase ?? "").toLowerCase().includes(q)
      );
    });
  }, [catalog, activeCat, query]);

  const displayed = isHome ? filtered.slice(0, 12) : filtered;

  return (
    <div id="tech-stack" className="relative bg-white scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-[740px]">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
              <Cpu className="w-3.5 h-3.5" />
              <span>OUR TOOLKIT • {catalog.length} PRODUCTION TECHNOLOGIES</span>
            </div>
            <h2
              className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.16] text-[#111827] mb-3"
              style={{ color: "#111827" }}
            >
              Modern, Battle-Tested Technologies
            </h2>
            <p className="text-[15.5px] text-[#4B5563]">
              Every framework, database, AI runtime, and cloud tool we deploy in production—click
              any technology to inspect our architectural blueprint.
            </p>
          </div>

          {!isHome && (
            <div className="relative w-full lg:w-[340px] shrink-0">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Next.js, PostgreSQL, Flutter..."
                aria-label="Search tech stack"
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

        {/* Filter Pills (Swipeable on mobile) */}
        {!isHome && (
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 mb-9 overflow-x-auto scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
            {categories.map((cat) => {
              const active = activeCat === cat;
              const count =
                cat === "all"
                  ? catalog.length
                  : catalog.filter((t) => t.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)]"
                      : "bg-white border-[#E5E7EB] text-[#374151] hover:border-[#BFDBFE] hover:bg-[#EFF6FF]/60 hover:text-[#2563EB]"
                  }`}
                >
                  {CATEGORY_LABELS[cat] ?? cat} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Tech Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {displayed.map((tech, idx) => {
            const slug = tech.slug || getTechSlug(tech.name);
            const tint = TINTS[idx % TINTS.length];
            return (
              <Link
                key={tech.name}
                href={`/tech-stack/${slug}`}
                className="group rounded-[18px] bg-white border border-[#E5E7EB] hover:border-[#BFDBFE] p-5 shadow-[0_4px_18px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_36px_rgba(37,99,235,0.10)] transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`px-2.5 py-1 rounded-lg border font-mono text-[11.5px] font-semibold ${tint.bg} ${tint.border} ${tint.text}`}
                    >
                      {tech.iconText}
                    </span>
                    {tech.version && (
                      <span className="text-[11px] font-mono text-[#6B7280] bg-[#F3F4F6] px-2 py-0.5 rounded-md">
                        {tech.version}
                      </span>
                    )}
                  </div>

                  <h3
                    className="text-[17px] text-[#111827] group-hover:text-[#2563EB] transition-colors mb-1.5"
                    style={{ color: "#111827" }}
                  >
                    {tech.name}
                  </h3>
                  <p className="text-[13px] text-[#4B5563] leading-relaxed line-clamp-3">
                    {tech.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F3F4F6] flex items-center justify-between text-[12px]">
                  <span className="text-[#6B7280] truncate">{tech.useCase || tech.category}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#2563EB] opacity-70 group-hover:opacity-100 shrink-0" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
