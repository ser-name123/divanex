"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import ServicesSection from "@/components/ServicesSection";
import SaaSSolutionsDeepDive from "@/components/services/SaaSSolutionsDeepDive";
import AiAgentCapabilities from "@/components/services/AiAgentCapabilities";
import MobileCloudInfrastructure from "@/components/services/MobileCloudInfrastructure";
import TechnicalDeliverablesMatrix from "@/components/services/TechnicalDeliverablesMatrix";
import ServicesPricingTiers from "@/components/services/ServicesPricingTiers";
import ServiceLevelAgreements from "@/components/services/ServiceLevelAgreements";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import ScrollObserver from "@/components/ScrollObserver";
import { Bot, Sparkles, ArrowUpRight, Layers } from "lucide-react";
import type { ServiceItem } from "@/data/services";

export default function ServicesPageClient({ services }: { services?: ServiceItem[] }) {
  return (
    <div className="relative min-h-screen bg-white text-[#111827] selection:bg-[#2563EB] selection:text-white overflow-x-hidden">
      <ScrollObserver />
      <Navbar />

      <main>
        {/* 1. Unified Cosmic Navy 2-Column Header */}
        <PageHeader route="/services" />

        {/* 1.5. Featured Flagship Spotlight Strip (AI Chatbot + Live Demo Showcase) */}
        <div className="bg-[#F8FAFF] border-b border-[#E5E7EB]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              href="/services/ai-chatbot"
              className="group rounded-2xl bg-white border border-[#DBEAFE] hover:border-[#2563EB] p-6 shadow-xs hover:shadow-[0_12px_32px_rgba(37,99,235,0.1)] transition-all flex items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    <Sparkles className="w-3 h-3" /> New Flagship Service
                  </span>
                  <div className="text-[17px] font-medium text-[#111827] mt-0.5">
                    AI Chatbot &amp; Conversational AI Development
                  </div>
                  <p className="text-[13px] text-[#4B5563] mt-1">
                    RAG chatbots across Web, WhatsApp &amp; Instagram with 48-hour prototype.
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#2563EB] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <Link
              href="/live-demo"
              className="group rounded-2xl bg-white border border-[#D1FAE5] hover:border-[#10B981] p-6 shadow-xs hover:shadow-[0_12px_32px_rgba(16,185,129,0.1)] transition-all flex items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EFFBF4] text-[#059669] flex items-center justify-center shrink-0 group-hover:bg-[#10B981] group-hover:text-white transition-colors">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
                    Ready-to-Launch Suites
                  </span>
                  <div className="text-[17px] font-medium text-[#111827] mt-0.5">
                    Explore 15+ White-Label Live Demos
                  </div>
                  <p className="text-[13px] text-[#4B5563] mt-1">
                    Food Delivery, Hospital HMIS, Coliving SaaS, EV Charging &amp; ERP — launch in days.
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#059669] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* 2. Full Capabilities Matrix */}
        <ServicesSection isHome={false} items={services} />

        {/* 3. SaaS Multi-Tenant Architectural Deep-Dive */}
        <SaaSSolutionsDeepDive />

        {/* 4. Autonomous AI Agents & Vector RAG Layer */}
        <AiAgentCapabilities />

        {/* 5. Mobile & Cloud Runtime Foundation */}
        <MobileCloudInfrastructure />

        {/* 6. Technical Deliverables Matrix & Repo Handover */}
        <TechnicalDeliverablesMatrix />

        {/* 7. Standardized Investment Tiers */}
        <ServicesPricingTiers />

        {/* 8. Service Level Agreements & Incident Management */}
        <ServiceLevelAgreements />

        {/* 9. Global Strategy CTA */}
        <CtaBanner route="/services" />
      </main>

      <Footer />
    </div>
  );
}
