"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { mailtoHref, telHref, whatsappUrl } from "@/lib/contactLinks";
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
} from "lucide-react";

const COUNTRY_CODES = ["+91", "+852", "+971", "+1", "+44", "+61"];

const BUDGET_OPTIONS = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $30,000",
  "$30,000+",
  "Not sure / Need estimation",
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
        service: "AI-Native Engineering Inquiry",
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
      className="relative overflow-hidden scroll-mt-20"
      style={{
        background:
          "linear-gradient(120deg, #EFF6FF 0%, #F8FAFF 48%, #FFF7ED 100%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Centered Header */}
        <div className="text-center max-w-[740px] mx-auto mb-12 sm:mb-14">
          <h2
            className="text-[32px] sm:text-[40px] lg:text-[44px] leading-[1.15] tracking-[-0.02em] font-semibold text-[#111827] mb-3.5"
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
          {/* Left Column: Vibrant Royal Blue Card + White Awards Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Royal Blue Work Inquiries Card */}
            <div className="relative overflow-hidden rounded-[22px] bg-[#2563EB] text-white p-7 sm:p-8 shadow-[0_18px_50px_rgba(37,99,235,0.28)] flex-1 flex flex-col justify-between">
              {/* Concentric Orbital Rings Graphic */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-20 w-72 h-72 rounded-full border border-white/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 w-52 h-52 rounded-full border border-white/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 w-32 h-32 rounded-full border border-white/15"
              />

              <div className="relative z-10">
                <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#BFDBFE] mb-2">
                  FOR WORK INQUIRIES
                </div>
                <h3
                  className="text-[24px] sm:text-[26px] font-semibold text-white mb-6"
                  style={{ color: "#FFFFFF" }}
                >
                  Let’s Build Something Extraordinary
                </h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-[12px] text-[#DBEAFE] font-medium">Email us</div>
                      <a
                        href={mailtoHref(siteConfig.contactEmail)}
                        className="text-[15.5px] font-semibold text-white hover:underline break-all"
                      >
                        {siteConfig.contactEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-[12px] text-[#DBEAFE] font-medium">Call Us</div>
                      <a
                        href={telHref(siteConfig.contactPhone)}
                        className="block text-[15px] font-semibold text-white hover:underline"
                      >
                        India / UAE / Canada: {siteConfig.contactPhone}
                      </a>
                      <a
                        href="tel:+85290270926"
                        className="block text-[14px] font-medium text-[#DBEAFE] hover:text-white hover:underline"
                      >
                        Hong Kong (APAC): +852-90270926
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-8 pt-5 border-t border-white/15">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-[13.5px] font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Direct WhatsApp Architecture Desk</span>
                </a>
              </div>
            </div>

            {/* White Rounded Awards Card Underneath */}
            <div className="rounded-[20px] bg-white border border-[#E5E7EB] p-6 shadow-[0_8px_28px_rgba(15,23,42,0.04)]">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-4">
                RECOGNIZED &amp; VERIFIED EXCELLENCE
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-3">
                  <Award className="w-6 h-6 text-[#2563EB] mx-auto mb-1.5" />
                  <div className="text-[12px] font-semibold text-[#111827]">Clutch 4.7★</div>
                  <div className="text-[10.5px] text-[#6B7280]">Verified Partner</div>
                </div>
                <div className="rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-3">
                  <Star className="w-6 h-6 text-[#10B981] mx-auto mb-1.5" />
                  <div className="text-[12px] font-semibold text-[#111827]">GoodFirms</div>
                  <div className="text-[10.5px] text-[#6B7280]">Top Rated Dev</div>
                </div>
                <div className="rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-3">
                  <ShieldCheck className="w-6 h-6 text-[#F97316] mx-auto mb-1.5" />
                  <div className="text-[12px] font-semibold text-[#111827]">Day-1 IP</div>
                  <div className="text-[10.5px] text-[#6B7280]">100% Code Transfer</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: White Rounded Contact Form Card */}
          <div className="lg:col-span-7 bg-white rounded-[22px] border border-[#E5E7EB] p-7 sm:p-9 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
            <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-1.5">
              FOR COLLABORATION INQUIRIES
            </div>
            <h3
              className="text-[22px] sm:text-[24px] font-semibold text-[#111827] mb-6"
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="nh-name"
                    className="block text-[12px] font-medium text-[#6B7280] mb-1"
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
                    className="w-full border-b border-[#D1D5DB] focus:border-[#2563EB] bg-transparent py-2.5 text-[14.5px] text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="nh-phone"
                    className="block text-[12px] font-medium text-[#6B7280] mb-1"
                  >
                    Mobile Number
                  </label>
                  <div className="flex items-center gap-2 border-b border-[#D1D5DB] focus-within:border-[#2563EB] transition-colors">
                    <select
                      aria-label="Country code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-transparent py-2.5 text-[14px] font-medium text-[#111827] outline-none cursor-pointer"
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
                      className="w-full bg-transparent py-2.5 text-[14.5px] text-[#111827] placeholder:text-[#9CA3AF] outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email + Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="nh-email"
                    className="block text-[12px] font-medium text-[#6B7280] mb-1"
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
                    className="w-full border-b border-[#D1D5DB] focus:border-[#2563EB] bg-transparent py-2.5 text-[14.5px] text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="nh-budget"
                    className="block text-[12px] font-medium text-[#6B7280] mb-1"
                  >
                    Budget (In USD)
                  </label>
                  <select
                    id="nh-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full border-b border-[#D1D5DB] focus:border-[#2563EB] bg-transparent py-2.5 text-[14.5px] text-[#111827] outline-none cursor-pointer transition-colors"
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
                    className="w-full rounded-xl border-2 border-dashed border-[#D1D5DB] hover:border-[#2563EB] bg-[#F9FAFB] hover:bg-[#EFF6FF]/40 px-4 py-4 text-center transition-colors cursor-pointer"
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
                  className="block text-[12px] font-medium text-[#6B7280] mb-1"
                >
                  Message *
                </label>
                <textarea
                  id="nh-message"
                  name="message"
                  required
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your goals, timeline, or current architecture..."
                  className="w-full border-b border-[#D1D5DB] focus:border-[#2563EB] bg-transparent py-2 text-[14.5px] text-[#111827] placeholder:text-[#9CA3AF] outline-none resize-none transition-colors"
                />
              </div>

              {/* Warm Orange Send Inquiry Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-[10px] bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 text-white text-[15px] font-semibold shadow-[0_8px_24px_rgba(249,115,22,0.32)] transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <span>Send Inquiry</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
