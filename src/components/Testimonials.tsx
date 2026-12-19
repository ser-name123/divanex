"use client";

import { useState, useMemo } from "react";
import { testimonialsData, type TestimonialItem } from "@/data/testimonials";
import { Star, Search, X, CheckCircle2, Quote } from "lucide-react";

export default function Testimonials({
  items,
  isHome = false,
}: {
  items?: TestimonialItem[];
  isHome?: boolean;
}) {
  const allReviews = items && items.length > 0 ? items : testimonialsData;

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of allReviews) {
      map.set(r.projectType, (map.get(r.projectType) ?? 0) + 1);
    }
    return ["All Stories", ...Array.from(map.keys())];
  }, [allReviews]);

  const [activeCat, setActiveCat] = useState("All Stories");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(9);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allReviews.filter((r) => {
      if (activeCat !== "All Stories" && r.projectType !== activeCat) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.company.toLowerCase().includes(q) ||
        r.quote.toLowerCase().includes(q) ||
        r.headline.toLowerCase().includes(q) ||
        r.projectType.toLowerCase().includes(q)
      );
    });
  }, [allReviews, activeCat, query]);

  const displayed = isHome ? filtered.slice(0, 6) : filtered.slice(0, visibleCount);
  const hasMore = !isHome && visibleCount < filtered.length;

  return (
    <div id="testimonials" className="relative bg-white scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-[740px]">
            <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
              IN THEIR WORDS • {allReviews.length} VERIFIED CLIENT REVIEWS
            </div>
            <h2
              className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.16] text-[#111827] mb-3"
              style={{ color: "#111827" }}
            >
              What It Is Like to Work With Us
            </h2>
            <p className="text-[15.5px] text-[#4B5563]">
              Public 4.7★–5.0★ reviews from founders, CTOs, and operations leaders across India,
              US, UK, UAE, Hong Kong, and Canada.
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
                placeholder="Search by client, industry or outcome..."
                aria-label="Search client reviews"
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
              const active = activeCat === cat;
              const count =
                cat === "All Stories"
                  ? allReviews.length
                  : allReviews.filter((r) => r.projectType === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCat(cat);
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

        {/* 3-Column Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((review) => (
            <article
              key={review.id}
              className="rounded-[20px] bg-white border border-[#E5E7EB] hover:border-[#BFDBFE] p-6 sm:p-7 shadow-[0_6px_24px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_38px_rgba(37,99,235,0.09)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: review.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[11px] font-semibold text-[#2563EB]">
                    {review.projectType}
                  </span>
                </div>

                <h3
                  className="text-[17.5px] leading-snug text-[#111827] mb-3"
                  style={{ color: "#111827" }}
                >
                  “{review.headline}”
                </h3>

                <p className="text-[13.5px] text-[#4B5563] leading-relaxed mb-4">
                  <Quote className="w-3.5 h-3.5 text-[#93C5FD] inline mr-1 -mt-0.5" />
                  {review.quote}
                </p>

                {review.metricsAchieved && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EFFBF4] border border-[#D1FAE5] text-[11.5px] font-semibold text-[#047857] mb-5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{review.metricsAchieved}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#F3F4F6] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] font-semibold text-[13px] flex items-center justify-center shrink-0">
                    {review.avatarText}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-[#111827] truncate">
                      {review.name}
                    </div>
                    <div className="text-[12px] text-[#6B7280] truncate">
                      {review.role}, {review.company}
                    </div>
                  </div>
                </div>
                <span className="text-[11px] text-[#6B7280] shrink-0">
                  {review.platform || "Verified"}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 9)}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#1D4ED8] text-[14px] font-semibold transition-all cursor-pointer"
            >
              <span>Load More Reviews</span>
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
