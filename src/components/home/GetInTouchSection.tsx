"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { mailtoHref, telHref, whatsappUrl } from "@/lib/contactLinks";
import { trackEvent } from "@/lib/analytics";
import {
  Mail,
  Phone,
  UploadCloud,
  Award,
  ShieldCheck,
  Star,
  AlertCircle,
  Loader2,
  MessageCircle,
  FileText,
  X,
  ArrowRight,
  Lock,
} from "lucide-react";

const COUNTRY_CODES = ["+91", "+852", "+971", "+1", "+44", "+61"];

const BUDGET_OPTIONS = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $30,000",
  "$30,000+",
  "Not sure / Need estimation",
];

const PROJECT_TYPE_OPTIONS = [
  "Custom Software / SaaS Platform",
  "AI & Workflow Automation",
  "Web Application",
  "Mobile App (iOS / Android)",
  "Enterprise ERP / CRM",
  "E-commerce / Marketplace",
  "Other / Not sure yet",
];

export default function GetInTouchSection() {
  const router = useRouter();
  const siteConfig = useSiteConfig();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [countryCode, setCountryCode] = useState("+91");
  const [attachedFileName, setAttachedFileName] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setAttachedFileName(file.name);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone ? `${countryCode} ${formData.phone}` : "",
        service: formData.projectType || "Custom Software & AI Engineering Inquiry",
        budget: formData.budget || "Not specified",
        timeline: "Immediate / Flexible",
        message: attachedFileName
          ? `${formData.message}\n\n[Attached brief filename: ${attachedFileName}]`
          : formData.message,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        const ref = typeof data.inquiryId === "string" ? data.inquiryId : "";
        router.push(
          `/thank-you?kind=contact${ref ? `&ref=${encodeURIComponent(ref)}` : ""}`
        );
        return;
      }

      setErrorMessage(
        data.error || "Something went wrong. Please try again or reach us via WhatsApp."
      );
    } catch {
      setErrorMessage(
        "Network error. Please check your connection or message us directly."
      );
    }

    setIsSubmitting(false);
  };

  const waLink = whatsappUrl(siteConfig);

  return (
    <section
      id="contact"
      className="relative bg-[#F8FAFF] border-t border-[#E5E7EB] overflow-hidden scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Centered Header */}
        <div className="text-center max-w-[760px] mx-auto mb-12 sm:mb-14">
          <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
            INITIATE YOUR SPRINT • 24-HOUR RESPONSE SLA
          </div>
          <h2
            className="text-[30px] sm:text-[40px] lg:text-[44px] leading-[1.15] tracking-[-0.02em] text-[#111827] mb-3.5"
            style={{ color: "#111827" }}
          >
            Start With a Conversation, Not a Contract
          </h2>
          <p className="text-[15.5px] sm:text-[16.5px] text-[#4B5563] leading-relaxed">
            Send us a short note about what you are building. Hear back from a senior engineer
            within 24 hours — with questions, a rough scope, and a realistic milestone plan.
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Cosmic Midnight Navy Inquiries Card + Verified Excellence Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Cosmic Midnight Navy Card (Matches Hero, PageHeader & Footer Hub) */}
            <div className="relative overflow-hidden rounded-[24px] bg-[#050B1E] text-white p-7 sm:p-8 shadow-[0_20px_60px_rgba(5,11,30,0.22)] border border-white/10 flex-1 flex flex-col justify-between">
              {/* Cosmic Aurora & Dot Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 88% 12%, rgba(37,99,235,0.38), transparent 58%), radial-gradient(circle at 12% 88%, rgba(16,185,129,0.20), transparent 55%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.07] border border-white/12 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93C5FD] mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
                  <span>FOR WORK INQUIRIES</span>
                </div>

                <h3
                  className="text-[24px] sm:text-[26px] leading-snug text-white mb-6"
                  style={{ color: "#FFFFFF" }}
                >
                  Let’s Build Something Extraordinary
                </h3>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#2563EB]/25 border border-[#3B82F6]/35 flex items-center justify-center shrink-0 text-[#60A5FA]">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11.5px] text-[#94A3B8] font-medium">Email us</div>
                      <a
                        href={mailtoHref(siteConfig.contactEmail)}
                        className="text-[14.5px] sm:text-[15px] font-semibold text-white hover:text-[#93C5FD] transition-colors break-all"
                      >
                        {siteConfig.contactEmail}
                      </a>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#10B981]/20 border border-[#10B981]/35 flex items-center justify-center shrink-0 text-[#34D399]">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-[11.5px] text-[#94A3B8] font-medium">Call Us</div>
                      <a
                        href={telHref(siteConfig.contactPhone)}
                        onClick={() => trackEvent("contact_call", { location: "home_get_in_touch", region: "in_ae_ca" })}
                        className="block text-[14.5px] font-semibold text-white hover:text-[#93C5FD] transition-colors"
                      >
                        India / UAE / Canada: {siteConfig.contactPhone}
                      </a>
                      <a
                        href="tel:+85290270926"
                        onClick={() => trackEvent("contact_call", { location: "home_get_in_touch", region: "hk" })}
                        className="block text-[13.5px] font-medium text-[#CBD5E1] hover:text-white transition-colors"
                      >
                        Hong Kong (APAC): +852 9027 0926
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-7 pt-5 border-t border-white/10">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("contact_whatsapp", { location: "home_get_in_touch" })}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#10B981]/20 hover:bg-[#10B981] border border-[#10B981]/40 text-white text-[13.5px] font-semibold transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Direct WhatsApp Architecture Desk</span>
                </a>
              </div>
            </div>

            {/* White Rounded Verified Excellence Card */}
            <div className="rounded-[20px] bg-white border border-[#E5E7EB] p-5 sm:p-6 shadow-[0_6px_24px_rgba(15,23,42,0.03)]">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-3.5">
                RECOGNIZED &amp; VERIFIED EXCELLENCE
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 text-center">
                <div className="rounded-xl bg-[#F8FAFF] border border-[#DBEAFE] p-3">
                  <Award className="w-5 h-5 text-[#2563EB] mx-auto mb-1.5" />
                  <div className="text-[12px] font-semibold text-[#111827]">Clutch 4.7★</div>
                  <div className="text-[10.5px] text-[#6B7280]">Verified Partner</div>
                </div>
                <div className="rounded-xl bg-[#EFFBF4] border border-[#D1FAE5] p-3">
                  <Star className="w-5 h-5 text-[#10B981] mx-auto mb-1.5" />
                  <div className="text-[12px] font-semibold text-[#111827]">GoodFirms</div>
                  <div className="text-[10.5px] text-[#6B7280]">Top Rated Dev</div>
                </div>
                <div className="rounded-xl bg-[#FFF7ED] border border-[#FFEDD5] p-3">
                  <ShieldCheck className="w-5 h-5 text-[#F97316] mx-auto mb-1.5" />
                  <div className="text-[12px] font-semibold text-[#111827]">Day-1 IP</div>
                  <div className="text-[10.5px] text-[#6B7280]">100% Ownership</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean White Rounded Form Card Matching Site Inputs & Royal Blue CTA */}
          <div className="lg:col-span-7 bg-white rounded-[24px] border border-[#E5E7EB] p-7 sm:p-9 shadow-[0_14px_45px_rgba(15,23,42,0.05)] flex flex-col justify-between">
            <div>
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-1.5">
                FOR COLLABORATION INQUIRIES
              </div>
              <h3
                className="text-[22px] sm:text-[25px] text-[#111827] mb-6"
                style={{ color: "#111827" }}
              >
                Tell Us About Your Project
              </h3>

              {errorMessage && (
                <div className="mb-5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-[13.5px] text-[#B91C1C] flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Row 1: Full Name + Mobile Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="nh-name"
                      className="block text-[12.5px] font-medium text-[#374151] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="nh-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Carter"
                      className="w-full rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] bg-[#F9FAFB] focus:bg-white px-3.5 py-2.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nh-phone"
                      className="block text-[12.5px] font-medium text-[#374151] mb-1.5"
                    >
                      Mobile / WhatsApp
                    </label>
                    <div className="flex items-center rounded-xl border border-[#D1D5DB] focus-within:border-[#2563EB] bg-[#F9FAFB] focus-within:bg-white transition-colors overflow-hidden">
                      <select
                        aria-label="Country code"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="bg-transparent pl-3 pr-1 py-2.5 text-[14px] font-medium text-[#111827] outline-none cursor-pointer border-r border-[#E5E7EB]"
                      >
                        {COUNTRY_CODES.map((code) => (
                          <option key={code} value={code}>
                            {code}
                          </option>
                        ))}
                      </select>
                      <input
                        id="nh-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="98765 43210"
                        className="w-full bg-transparent px-3 py-2.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Email + Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="nh-email"
                      className="block text-[12.5px] font-medium text-[#374151] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="nh-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] bg-[#F9FAFB] focus:bg-white px-3.5 py-2.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nh-budget"
                      className="block text-[12.5px] font-medium text-[#374151] mb-1.5"
                    >
                      Estimated Budget (USD)
                    </label>
                    <select
                      id="nh-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] bg-[#F9FAFB] focus:bg-white px-3.5 py-2.5 text-[14px] text-[#111827] outline-none cursor-pointer transition-colors"
                    >
                      <option value="">Select estimated budget</option>
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3: Project Type */}
                <div>
                  <label
                    htmlFor="nh-project-type"
                    className="block text-[12.5px] font-medium text-[#374151] mb-1.5"
                  >
                    Project Type
                  </label>
                  <select
                    id="nh-project-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] bg-[#F9FAFB] focus:bg-white px-3.5 py-2.5 text-[14px] text-[#111827] outline-none cursor-pointer transition-colors"
                  >
                    <option value="">What do you want to build?</option>
                    {PROJECT_TYPE_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dashed File Upload Box */}
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept=".pdf,.doc,.docx,.txt,.png,.jpg"
                    onChange={handleFileChange}
                  />
                  {attachedFileName ? (
                    <div className="flex items-center justify-between rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-[13.5px] text-[#1D4ED8]">
                      <span className="inline-flex items-center gap-2 truncate">
                        <FileText className="w-4 h-4 shrink-0" />
                        <span className="truncate">{attachedFileName}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setAttachedFileName(null)}
                        className="text-[#4B5563] hover:text-[#111827] cursor-pointer"
                        aria-label="Remove file"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full rounded-xl border-2 border-dashed border-[#D1D5DB] hover:border-[#2563EB] bg-[#F9FAFB] hover:bg-[#EFF6FF]/40 px-4 py-3.5 text-center transition-colors cursor-pointer"
                    >
                      <div className="inline-flex items-center gap-2 text-[13.5px] text-[#4B5563]">
                        <UploadCloud className="w-4 h-4 text-[#2563EB]" />
                        <span>
                          <span className="font-semibold text-[#2563EB]">Browse</span> or Drag and
                          Drop Project Brief (Optional)
                        </span>
                      </div>
                    </button>
                  )}
                </div>

                {/* Message Textarea */}
                <div>
                  <label
                    htmlFor="nh-message"
                    className="block text-[12.5px] font-medium text-[#374151] mb-1.5"
                  >
                    Project Scope &amp; Goals *
                  </label>
                  <textarea
                    id="nh-message"
                    name="message"
                    required
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your goals, timeline, or current architecture..."
                    className="w-full rounded-xl border border-[#D1D5DB] focus:border-[#2563EB] bg-[#F9FAFB] focus:bg-white px-3.5 py-2.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] outline-none resize-none transition-colors"
                  />
                </div>

                {/* Submit Row: Royal Blue Gradient CTA + NDA Reassurance */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] disabled:opacity-60 text-white text-[14.5px] font-semibold shadow-[0_8px_24px_rgba(37,99,235,0.32)] transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Technical Inquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6B7280]">
                    <Lock className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>100% NDA Protected • Reply in &lt; 24h</span>
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
