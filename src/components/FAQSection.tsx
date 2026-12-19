"use client";

import { useState } from "react";
import { usePageContent } from "@/context/SiteContentContext";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { ChevronDown, MessageCircle } from "lucide-react";
import RichText from "@/components/RichText";

export default function FAQSection() {
  const content = usePageContent();
  const faqs = content.faqs ?? [];
  const heading = content.faqHeading;
  const whatsapp = useSiteConfig().whatsappNumber.replace(/[^0-9]/g, "");

  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div id="faqs" className="relative bg-[#F8FAFF] border-b border-[#E5E7EB] scroll-mt-20">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Header */}
        <div className="text-center max-w-[740px] mx-auto mb-12">
          <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
            {heading.eyebrow}
          </div>
          <h2
            className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.16] text-[#111827] mb-3.5"
            style={{ color: "#111827" }}
          >
            {heading.title}{" "}
            {heading.highlight && (
              <span className="text-[#2563EB]">{heading.highlight}</span>
            )}
          </h2>
          <p className="text-[15.5px] text-[#4B5563] leading-relaxed">
            <RichText inline value={heading.description} />
          </p>
        </div>

        {/* Clean Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? "border-[#BFDBFE] bg-white shadow-[0_10px_30px_rgba(37,99,235,0.08)]"
                    : "border-[#E5E7EB] bg-white/85 hover:border-[#D1D5DB]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    {faq.category && (
                      <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[10.5px] font-semibold uppercase tracking-wider text-[#2563EB] shrink-0">
                        {faq.category}
                      </span>
                    )}
                    <span className="text-[15.5px] font-medium text-[#111827]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#2563EB]" : "text-[#6B7280]"
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-[14.5px] text-[#4B5563] leading-relaxed border-t border-[#F3F4F6] pt-3.5">
                    <RichText value={faq.answer} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct WhatsApp Prompt */}
        <div className="mt-10 rounded-2xl bg-white border border-[#E5E7EB] p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div>
            <div className="text-[16px] font-medium text-[#111827]">
              Still have a specific technical or pricing question?
            </div>
            <p className="text-[13.5px] text-[#6B7280] mt-0.5">
              Message a Divanex solutions architect directly on WhatsApp — typical reply in &lt; 15 mins.
            </p>
          </div>
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-[13.5px] font-semibold shrink-0 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
