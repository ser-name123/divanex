"use client";

import Link from "next/link";
import {
  Navigation,
  Building2,
  Zap,
  Globe,
  Stethoscope,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

export default function SignatureAiSolutionsSection() {
  return (
    <section id="solutions" className="relative bg-white overflow-hidden scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Header */}
        <div className="text-center max-w-[760px] mx-auto mb-12 sm:mb-14">
          <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-3">
            SHIPPED BY DIVANEX
          </div>
          <h2
            className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] font-semibold text-[#111827] mb-3.5"
            style={{ color: "#111827" }}
          >
            Production Systems We’ve Built
          </h2>
          <p className="text-[15.5px] sm:text-[16.5px] text-[#4B5563]">
            Real platforms running in production across food delivery, coliving SaaS, EV charging,
            industrial B2B, and clinical healthcare.
          </p>
        </div>

        {/* Row 1: 3 Equal Columns — Fynito, Our PG, Evtor */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* 1. Fynito */}
          <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)] flex flex-col justify-between">
            <div>
              <div className="rounded-2xl bg-[#F0F5FF] border border-[#DBEAFE] p-4 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#2563EB]">
                    <Navigation className="w-3.5 h-3.5" /> Live Rider Telemetry
                  </span>
                  <span className="text-[10.5px] font-mono px-2 py-0.5 rounded-full bg-white text-[#2563EB] border border-[#BFDBFE]">
                    &lt; 120ms ping
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {["Order Dispatch", "Kitchen Sync", "GPS Route"].map((node) => (
                    <div
                      key={node}
                      className="rounded-lg bg-white border border-[#DBEAFE] py-2 px-1.5 text-[11px] font-semibold text-[#1F2937] shadow-2xs"
                    >
                      {node}
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-1">
                HYPERLOCAL FOOD DELIVERY
              </div>
              <h3
                className="text-[22px] font-semibold text-[#111827] mb-2"
                style={{ color: "#111827" }}
              >
                Fynito
              </h3>
              <p className="text-[14px] text-[#4B5563] leading-relaxed mb-5">
                High-concurrency on-demand delivery ecosystem featuring real-time rider dispatch,
                live kitchen tracking, surge pricing, and multi-gateway checkout.
              </p>

              <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6B7280] mb-3">
                BUILT WITH:
              </div>
              <ul className="space-y-2.5 text-[13.5px] text-[#374151]">
                {[
                  "React Native rider & customer apps + Next.js admin",
                  "Socket.io live GPS telemetry & dynamic geofencing",
                  "PostgreSQL + Stripe automated merchant payouts",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rotate-45 bg-[#2563EB] mt-1.5 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 2. Our PG */}
          <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)] flex flex-col justify-between">
            <div>
              <div className="rounded-2xl bg-[#EFFBF4] border border-[#D1FAE5] p-4 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#059669]">
                    <Building2 className="w-3.5 h-3.5" /> Multi-Property Coliving OS
                  </span>
                  <span className="text-[10.5px] font-mono px-2 py-0.5 rounded-full bg-white text-[#059669] border border-[#A7F3D0]">
                    Zero Errors
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between rounded-lg bg-white border border-[#D1FAE5] px-3 py-1.5 text-[11.5px]">
                    <span className="font-medium text-[#111827]">Visual Bed Matrix Synced</span>
                    <span className="text-[#059669] font-semibold">100%</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white border border-[#D1FAE5] px-3 py-1.5 text-[11.5px]">
                    <span className="font-medium text-[#111827]">Razorpay AutoPay &amp; WhatsApp</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                  </div>
                </div>
              </div>

              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#059669] mb-1">
                PROPTECH &amp; COLIVING SAAS
              </div>
              <h3
                className="text-[22px] font-semibold text-[#111827] mb-2"
                style={{ color: "#111827" }}
              >
                Our PG
              </h3>
              <p className="text-[14px] text-[#4B5563] leading-relaxed mb-5">
                Cloud &amp; mobile management suite for hostels and coliving chains with automated
                monthly rent invoicing, visual bed occupancy, and tenant ticketing.
              </p>

              <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6B7280] mb-3">
                BUILT WITH:
              </div>
              <ul className="space-y-2.5 text-[13.5px] text-[#374151]">
                {[
                  "Flutter mobile app + Next.js multi-branch dashboard",
                  "Automated Razorpay AutoPay & WhatsApp reminders",
                  "Biometric check-in sync & zero double bookings",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rotate-45 bg-[#10B981] mt-1.5 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3. Evtor */}
          <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)] flex flex-col justify-between">
            <div>
              <div className="rounded-2xl bg-[#F0F5FF] border border-[#DBEAFE] p-4 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#2563EB]">
                    <Zap className="w-3.5 h-3.5" /> OCPP 2.0.1 EV Telemetry
                  </span>
                  <span className="text-[10.5px] font-mono px-2 py-0.5 rounded-full bg-white text-[#10B981] border border-[#D1FAE5]">
                    2.4s QR start
                  </span>
                </div>
                <div className="flex items-end gap-1.5 h-12 px-1">
                  {[35, 52, 44, 68, 82, 60, 48, 56, 72, 64].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm bg-[#2563EB]/75"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-1">
                CONNECTED EV INFRASTRUCTURE
              </div>
              <h3
                className="text-[22px] font-semibold text-[#111827] mb-2"
                style={{ color: "#111827" }}
              >
                Evtor
              </h3>
              <p className="text-[14px] text-[#4B5563] leading-relaxed mb-5">
                Smart EV charging station network supporting live charger availability, OCPP 2.0.1
                station sync, dynamic tariffs, and instant QR charging sessions.
              </p>

              <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6B7280] mb-3">
                BUILT WITH:
              </div>
              <ul className="space-y-2.5 text-[13.5px] text-[#374151]">
                {[
                  "React Native EV driver app & real-time telemetry HUD",
                  "MQTT broker + TimescaleDB + Redis station state",
                  "Automated slot booking & in-app wallet billing",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rotate-45 bg-[#2563EB] mt-1.5 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Row 2: 1/3 + 2/3 Asymmetric Split — SM Supermoda / Parana Tool + Magnus Partners Healthcare */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 4. SM Supermoda & Parana Tool (1/3 width) */}
          <div className="lg:col-span-4 rounded-[20px] border border-[#FFEDD5] bg-[#FFFBF7] p-6 sm:p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)] flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center text-[#F97316] mb-5">
                <Globe className="w-5 h-5" />
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EA580C] mb-1">
                3D REAL ESTATE &amp; B2B PORTALS
              </div>
              <h3
                className="text-[22px] font-semibold text-[#111827] mb-2"
                style={{ color: "#111827" }}
              >
                SM Supermoda &amp; Parana Tool
              </h3>
              <p className="text-[14px] text-[#4B5563] leading-relaxed mb-5">
                Ultra-fast luxury 3D WebGL real estate discovery (0.8s load) and industrial CNC
                tooling configurators (&lt; 3s parametric RFQ quoting).
              </p>

              <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6B7280] mb-3">
                HIGHLIGHTS:
              </div>
              <ul className="space-y-2.5 text-[13.5px] text-[#374151]">
                {[
                  "Three.js / WebGL interactive floor explorers",
                  "Algolia sub-30ms catalog & datasheet search",
                  "Instant broker lead routing & B2B RFQ quotes",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rotate-45 bg-[#F97316] mt-1.5 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#FFEDD5]">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#EA580C] hover:underline"
              >
                <span>View Full Portfolio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 5. Magnus Partners & Healthcare HMIS (2/3 width wide card) */}
          <div className="lg:col-span-8 rounded-[20px] border border-[#D1FAE5] bg-[#F7FDF9] p-6 sm:p-8 shadow-[0_8px_30px_rgba(15,23,42,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#059669]">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#059669]">
                      HEALTHCARE &amp; CLINICAL NETWORKS
                    </div>
                    <h3
                      className="text-[22px] sm:text-[24px] font-semibold text-[#111827]"
                      style={{ color: "#111827" }}
                    >
                      Magnus Partners &amp; Divanex HMIS
                    </h3>
                  </div>
                </div>
                <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#D1FAE5] text-[#047857]">
                  16× Faster Consultation Turnaround
                </span>
              </div>

              <p className="text-[14.5px] text-[#4B5563] leading-relaxed mb-5 max-w-[680px]">
                HIPAA-compliant medical collaboration and hospital management suites connecting
                clinicians, diagnostic labs, pharmacy inventory, and telehealth—built on HL7 FHIR
                v4 and PostgreSQL Row-Level Security.
              </p>

              <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6B7280] mb-3">
                CAPABILITIES:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13.5px] text-[#374151] mb-6">
                {[
                  "OPD, IPD, OT, ICU, Lab (LIS) & Pharmacy modules",
                  "HL7 FHIR v4, ABDM-aligned & HIPAA-ready architecture",
                  "Secure case sharing, DICOM imaging & telehealth sync",
                  "Consultation turnaround cut from 72h → 4.5h",
                ].map((c) => (
                  <div key={c} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rotate-45 bg-[#10B981] mt-1.5 shrink-0" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Clinical Workflow Preview Strip */}
            <div className="rounded-2xl bg-white border border-[#D1FAE5] p-4 shadow-xs">
              <div className="flex items-center justify-between text-[11.5px] text-[#6B7280] pb-2.5 mb-2.5 border-b border-[#F3F4F6]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#111827]">
                  <Stethoscope className="w-3.5 h-3.5 text-[#10B981]" />
                  Divanex Production Delivery Stack
                </span>
                <Link
                  href="/portfolio"
                  className="font-semibold text-[#059669] hover:underline inline-flex items-center gap-1"
                >
                  All 6 Case Studies <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: "HL7 FHIR v4", task: "Clinical Case & EHR Sync", status: "HIPAA-Ready" },
                  { id: "PostgreSQL RLS", task: "Tenant-Isolated Patient Data", status: "Encrypted" },
                  { id: "Python FastAPI", task: "Diagnostic & Lab APIs", status: "4.5h SLA" },
                ].map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-3"
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="font-mono font-semibold text-[#6B7280]">{t.id}</span>
                      <span className="text-[#059669] font-semibold">{t.status}</span>
                    </div>
                    <div className="text-[12.5px] font-medium text-[#111827] truncate">
                      {t.task}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
