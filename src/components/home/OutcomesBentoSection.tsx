"use client";

import { Building2, Bot, Layers, Stethoscope, Navigation, ShieldCheck } from "lucide-react";

const OUTCOMES = [
  {
    icon: Building2,
    title: "Replace Spreadsheets with Custom ERP",
    quote: "Zero per-seat licence fees. Built around your exact workflow.",
    description:
      "Unify multi-location inventory, GST/VAT accounting, MRP-II production, vendor portals, and biometric payroll into one owned codebase.",
    glow: "radial-gradient(circle at 0% 0%, rgba(37, 99, 235, 0.32), transparent 60%)",
    iconColor: "text-[#60A5FA]",
    iconBg: "bg-[#2563EB]/15 border-[#3B82F6]/30",
  },
  {
    icon: Bot,
    title: "Ship Production AI Agents & RAG",
    quote: "Document pipelines and copilots wired into your live systems.",
    description:
      "Deploy retrieval-augmented assistants, WhatsApp Business Cloud API bots, and automated invoicing workflows with full audit logs.",
    glow: "radial-gradient(circle at 0% 0%, rgba(124, 58, 237, 0.34), transparent 60%)",
    iconColor: "text-[#A78BFA]",
    iconBg: "bg-[#7C3AED]/15 border-[#8B5CF6]/30",
  },
  {
    icon: Layers,
    title: "Launch Multi-Tenant SaaS Platforms",
    quote: "PostgreSQL RLS, automated billing, and sub-50ms edge UX.",
    description:
      "Go from MVP to enterprise SaaS with tenant isolation, Stripe/Razorpay AutoPay subscriptions, role-based access, and scalable cloud infra.",
    glow: "radial-gradient(circle at 0% 0%, rgba(236, 72, 153, 0.30), transparent 60%)",
    iconColor: "text-[#F472B6]",
    iconBg: "bg-[#EC4899]/15 border-[#EC4899]/30",
  },
  {
    icon: Stethoscope,
    title: "Modernize Hospital & Clinical Ops",
    quote: "ABDM & HIPAA-ready HMIS across OPD, IPD, Lab & Pharmacy.",
    description:
      "Connect patient registration, EHR/EMR, digital prescriptions, DICOM imaging, and automated insurance billing without paper bottlenecks.",
    glow: "radial-gradient(circle at 0% 0%, rgba(16, 185, 129, 0.28), transparent 60%)",
    iconColor: "text-[#34D399]",
    iconBg: "bg-[#10B981]/15 border-[#10B981]/30",
  },
  {
    icon: Navigation,
    title: "High-Concurrency Mobile & Mobility",
    quote: "Sub-120ms GPS telemetry, EV charging & 60 FPS native UX.",
    description:
      "Engineer hyperlocal delivery dispatch, OCPP 2.0.1 EV station apps, and real-time field sales trackers in React Native & Flutter.",
    glow: "radial-gradient(circle at 0% 0%, rgba(249, 115, 22, 0.28), transparent 60%)",
    iconColor: "text-[#FB923C]",
    iconBg: "bg-[#F97316]/15 border-[#F97316]/30",
  },
  {
    icon: ShieldCheck,
    title: "Keep 100% Source Code & Cloud Control",
    quote: "Clean documentation, automated CI/CD, and zero agency lock-in.",
    description:
      "Every commit lives in your GitHub, deploys to your AWS/GCP account, and comes with full IP assignment and 24/7 hypercare.",
    glow: "radial-gradient(circle at 0% 0%, rgba(56, 189, 248, 0.28), transparent 60%)",
    iconColor: "text-[#38BDF8]",
    iconBg: "bg-[#0EA5E9]/15 border-[#38BDF8]/30",
  },
];

export default function OutcomesBentoSection() {
  return (
    <section className="relative bg-[#071024] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80')",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,16,36,0.92) 0%, rgba(11,21,44,0.88) 50%, rgba(7,16,36,0.96) 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="text-center max-w-[760px] mx-auto mb-12 sm:mb-14">
          <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA] mb-3">
            FROM IDEA TO PRODUCTION
          </div>
          <h2
            className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] font-semibold text-white mb-3.5"
            style={{ color: "#FFFFFF" }}
          >
            What Divanex Helps You Build &amp; Solve
          </h2>
          <p className="text-[15.5px] sm:text-[16.5px] text-[#CBD5E1]">
            Practical engineering for businesses that outgrow spreadsheets, rigid SaaS, and slow
            agencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {OUTCOMES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="relative overflow-hidden rounded-[18px] bg-[#0D1326]/90 border border-white/[0.09] hover:border-white/20 p-7 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: item.glow }}
                />

                <div className="relative z-10">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${item.iconBg}`}
                  >
                    <Icon className={`w-5 h-5 ${item.iconColor}`} />
                  </div>

                  <h3
                    className="text-[20px] font-semibold text-white leading-snug mb-2"
                    style={{ color: "#FFFFFF" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[14px] italic text-[#93C5FD] mb-3 leading-relaxed">
                    “{item.quote}”
                  </p>
                  <p className="text-[14px] text-[#94A3B8] leading-[1.65]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
