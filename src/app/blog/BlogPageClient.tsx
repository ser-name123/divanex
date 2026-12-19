"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import ScrollObserver from "@/components/ScrollObserver";
import { initialBlogPosts, BlogPost } from "@/data/blogData";
import BlogDirectoryClient from "@/components/blog/BlogDirectoryClient";

export default function BlogPageClient() {
  const [posts, setPosts] = useState<BlogPost[]>(initialBlogPosts);

  useEffect(() => {
    fetch("/api/blog")
      .then((r) => r.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setPosts(data.data);
        }
      })
      .catch(() => {
        // Fallback to defaultBlogPosts
      });
  }, []);

  return (
    <div className="relative min-h-screen bg-white text-[#111827] selection:bg-[#2563EB] selection:text-white overflow-x-hidden">
      <ScrollObserver />

      <Navbar />

      <main>
        {/* Section 1: Unified Cosmic Navy Header */}
        <PageHeader route="/blog" tokens={{ postCount: posts.length }} />

        {/* Section 2: Interactive Blog Directory */}
        <BlogDirectoryClient initialPosts={posts} />

        {/* Section 3: Closing Strategy CTA */}
        <CtaBanner route="/blog" />
      </main>

      <Footer />
    </div>
  );
}
