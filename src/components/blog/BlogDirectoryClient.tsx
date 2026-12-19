"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { BlogPost } from "@/data/blogData";
import { Search, X, Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";

interface BlogDirectoryClientProps {
  initialPosts: BlogPost[];
}

function formatDate(raw: string) {
  try {
    return new Date(raw).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return raw;
  }
}

export default function BlogDirectoryClient({ initialPosts }: BlogDirectoryClientProps) {
  const published = useMemo(
    () => initialPosts.filter((p) => p.status !== "draft"),
    [initialPosts]
  );

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of published) {
      map.set(p.category, (map.get(p.category) ?? 0) + 1);
    }
    return ["All", ...Array.from(map.keys())];
  }, [published]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return published.filter((p) => {
      if (activeCategory !== "All" && p.category !== activeCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tags ?? []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [published, activeCategory, query]);

  return (
    <div className="relative bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-[740px]">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>FROM THE WORKBENCH • ENGINEERING BLUEPRINTS</span>
            </div>
            <h2
              className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.16] text-[#111827] mb-3"
              style={{ color: "#111827" }}
            >
              Notes From Problems We Had to Solve
            </h2>
            <p className="text-[15.5px] text-[#4B5563]">
              Deep technical write-ups by Divanex architects on hyperlocal dispatch, PostgreSQL
              RLS, coliving AutoPay, healthcare HMIS, and production AI agents.
            </p>
          </div>

          <div className="relative w-full lg:w-[340px] shrink-0">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search blueprints, AI, SaaS, ERP..."
              aria-label="Search blog articles"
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
        </div>

        {/* Category Filter Pills (Swipeable on mobile) */}
        <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 mb-9 overflow-x-auto scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)]"
                    : "bg-white border-[#E5E7EB] text-[#374151] hover:border-[#BFDBFE] hover:bg-[#EFF6FF]/60 hover:text-[#2563EB]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 3-Column Editorial Article Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-12 text-center">
            <p className="text-[15px] text-[#4B5563] mb-4">
              No articles matched “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-[13.5px] font-semibold cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filtered.map((post) => (
              <article
                key={post.id}
                className="group bg-white rounded-[20px] border border-[#E5E7EB] overflow-hidden shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_16px_42px_rgba(37,99,235,0.10)] hover:border-[#BFDBFE] transition-all duration-200 flex flex-col"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="block aspect-[16/10] overflow-hidden bg-[#F3F4F6] relative"
                >
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#050B1E]/80 backdrop-blur-xs text-white text-[11px] font-semibold">
                    {post.category}
                  </span>
                </Link>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-[12px] font-medium text-[#6B7280] mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                        {formatDate(post.publishedAt)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#10B981]" />
                        {post.readTime}
                      </span>
                    </div>

                    <Link href={`/blog/${post.slug}`}>
                      <h3
                        className="text-[19px] leading-[1.35] text-[#111827] group-hover:text-[#2563EB] transition-colors mb-2.5 line-clamp-2"
                        style={{ color: "#111827" }}
                      >
                        {post.title}
                      </h3>
                    </Link>

                    <p className="text-[13.5px] text-[#4B5563] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#F3F4F6] flex items-center justify-between gap-2">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#111827] group-hover:text-[#2563EB] transition-colors"
                    >
                      <span className="w-7 h-7 rounded-full border border-[#E5E7EB] group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center transition-all">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                      <span>Read Blueprint</span>
                    </Link>
                    <span className="text-[12px] text-[#6B7280] truncate">
                      {post.author?.name}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
