"use client";

import SmartLink from "@/components/SmartLink";
import { ArrowRight, Briefcase, MessageCircle, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { usePageContent } from "@/context/SiteContentContext";
import { useSiteConfig } from "@/context/SiteConfigContext";
import RichText from "@/components/RichText";

interface CtaBannerProps {
  onOpenConsultation?: () => void;
  route?: string;
}

export default function CtaBanner({
  onOpenConsultation: _onOpenConsultation,
  route,
}: CtaBannerProps) {
  const content = usePageContent();
  const override = route ? content.ctaOverrides?.[route] : undefined;
  const banner = { ...content.ctaBanner, ...(override ?? {}) };
  const whatsapp = useSiteConfig().whatsappNumber.replace(/[^0-9]/g, "");

  return (
    <div className="relative bg-white py-14 sm:py-16 border-t border-[#E5E7EB]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-[26px] p-8 sm:p-12 text-center text-white shadow-[0_24px_70px_rgba(5,11,30,0.22)]"
          style={{
            background:
              "linear-gradient(125deg, #050B1E 0%, #0D1E4C 52%, #1D4ED8 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#3B82F6]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#10B981]/18 blur-3xl"
          />

          <div className="relative z-10 max-w-[820px] mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD] mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#34D399]" />
              <span>{banner.badge}</span>
            </div>

            <h2
              className="text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.15] text-white mb-4"
              style={{ color: "#FFFFFF" }}
            >
              {banner.title}{" "}
              <span className="text-[#93C5FD]">{banner.highlight}</span>
            </h2>

            <p className="text-[#CBD5E1] text-[15px] sm:text-[16.5px] leading-relaxed max-w-[660px] mx-auto mb-8">
              <RichText inline value={banner.subtitle} />
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <SmartLink
                href={banner.primaryHref}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-[14.5px] font-semibold shadow-[0_8px_24px_rgba(249,115,22,0.35)] transition-all"
              >
                <span>{banner.primaryLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </SmartLink>

              <SmartLink
                href={banner.secondaryHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/25 text-white text-[14.5px] font-medium transition-all"
              >
                <Briefcase className="w-4 h-4 text-[#93C5FD]" />
                <span>{banner.secondaryLabel}</span>
              </SmartLink>

              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#10B981]/20 hover:bg-[#10B981] border border-[#10B981]/40 text-white text-[14.5px] font-medium transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Direct WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-[12.5px] text-[#CBD5E1]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#34D399]" />
                <span>100% IP &amp; Code Transfer</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#60A5FA]" />
                <span>24-Hour Scope Response</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
