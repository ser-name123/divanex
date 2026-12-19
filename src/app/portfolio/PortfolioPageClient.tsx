"use client";

import Navbar from "@/components/Navbar";
import type { PortfolioProject } from "@/data/portfolio";
import PageHeader from "@/components/PageHeader";
import SuccessStoriesCarouselSection from "@/components/home/SuccessStoriesCarouselSection";
import PortfolioSection from "@/components/PortfolioSection";
import IndustryImpactStats from "@/components/portfolio/IndustryImpactStats";
import ClientRoiAnalysis from "@/components/portfolio/ClientRoiAnalysis";
import ArchitectureCaseStudies from "@/components/portfolio/ArchitectureCaseStudies";
import ConfidentialWorkNotice from "@/components/portfolio/ConfidentialWorkNotice";
import ClientDeliveryTimeline from "@/components/portfolio/ClientDeliveryTimeline";
import PortfolioAuditCriteria from "@/components/portfolio/PortfolioAuditCriteria";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import ScrollObserver from "@/components/ScrollObserver";

export default function PortfolioPageClient({
  projects,
  detailSlugs,
}: {
  projects?: PortfolioProject[];
  detailSlugs?: string[];
}) {
  return (
    <div className="relative min-h-screen bg-white text-[#111827] selection:bg-[#2563EB] selection:text-white overflow-x-hidden">
      <ScrollObserver />
      <Navbar />

      <main>
        {/* 1. Unified Cosmic Navy 2-Column Header */}
        <PageHeader route="/portfolio" />

        {/* 1.5. Interactive Client Success Stories with Circular KPI Rings */}
        <SuccessStoriesCarouselSection />

        {/* 2. Portfolio Showcase Grid */}
        <PortfolioSection items={projects} detailSlugs={detailSlugs} />

        {/* 3. Industry Impact Stats */}
        <IndustryImpactStats />

        {/* 4. Verified Client ROI Financial Analysis */}
        <ClientRoiAnalysis />

        {/* 5. Complex Technical & Architectural Case Studies */}
        <ArchitectureCaseStudies />

        {/* 6. Enterprise Confidentiality & NDA Work Notice */}
        <ConfidentialWorkNotice />

        {/* 7. Average Sprint Delivery Timeline */}
        <ClientDeliveryTimeline />

        {/* 8. Quality Criteria & Audit Standards */}
        <PortfolioAuditCriteria />

        {/* 9. Call to Action */}
        <CtaBanner route="/portfolio" />
      </main>

      <Footer />
    </div>
  );
}
