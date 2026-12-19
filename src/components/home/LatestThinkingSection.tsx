"use client";

import Link from "next/link";
import { Calendar, ArrowRight, ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/data/blogData";

const FALLBACK_POSTS = [
  {
    id: "f1",
    slug: "hyperlocal-delivery-dispatch-algorithms-gps-telemetry",
    title: "Engineering Sub-15 Minute Hyperlocal Delivery & Live GPS Telemetry",
    excerpt:
      "How we architected real-time driver batching, H3 spatial indexing, and battery-optimized mobile telemetry for high-throughput dispatch.",
    coverImage:
      "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-09-14",
  },
  {
    id: "f2",
    slug: "ai-agents-production-architecture",
    title: "From Prototype to Production AI: Designing Deterministic Agent Workflows",
    excerpt:
      "A practical blueprint for tool-calling guardrails, retrieval evaluation loops, and latency budgets in enterprise AI applications.",
    coverImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-10-02",
  },
  {
    id: "f3",
    slug: "multi-tenant-saas-postgresql-rls",
    title: "Multi-Tenant SaaS Security with PostgreSQL Row-Level Security",
    excerpt:
      "Isolating tenant data at the database kernel level while keeping connection pooling fast and migrations predictable.",
    coverImage:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-11-08",
  },
];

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

export default function LatestThinkingSection({ posts }: { posts?: BlogPost[] }) {
  const displayPosts = posts && posts.length > 0 ? posts.slice(0, 3) : FALLBACK_POSTS;

  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Header */}
        <div className="text-center max-w-[740px] mx-auto mb-12 sm:mb-14">
          <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-3">
            INSIGHT
          </div>
          <h2
            className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] font-semibold text-[#111827] mb-3.5"
            style={{ color: "#111827" }}
          >
            Latest Thinking
          </h2>
          <p className="text-[15.5px] sm:text-[16.5px] text-[#4B5563]">
            Perspectives on AI, engineering, and the future of software development.
          </p>
        </div>

        {/* 3-Column Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {displayPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-[18px] border border-[#E5E7EB] overflow-hidden shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_16px_40px_rgba(37,99,235,0.10)] hover:border-[#BFDBFE] transition-all duration-200 flex flex-col"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="block aspect-[16/10] overflow-hidden bg-[#F3F4F6]"
              >
                {post.coverImage ? (
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    width={640}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-full h-full bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#0EA5E9]"
                  />
                )}
              </Link>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#6B7280] mb-3">
                    <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <h3
                      className="text-[18.5px] leading-[1.35] font-semibold text-[#111827] group-hover:text-[#2563EB] transition-colors mb-2.5 line-clamp-2"
                      style={{ color: "#111827" }}
                    >
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-[14px] text-[#4B5563] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F3F4F6]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#111827] group-hover:text-[#2563EB] transition-colors"
                  >
                    <span className="w-7 h-7 rounded-full border border-[#E5E7EB] group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center transition-all">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span>
                      Read More<span className="sr-only"> — {post.title}</span>
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Centered CTA */}
        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-semibold shadow-[0_8px_24px_rgba(37,99,235,0.28)] transition-all"
          >
            <span>View All Articles</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
