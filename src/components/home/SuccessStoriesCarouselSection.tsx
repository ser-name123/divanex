"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight, Sparkles } from "lucide-react";

interface StoryOutcome {
  value: string;
  label: string;
  pct: number;
  color: string;
}

interface SuccessStory {
  id: string;
  category: string;
  headline: string;
  scenario: string;
  solution: string;
  highlights: string[];
  outcomes: [StoryOutcome, StoryOutcome, StoryOutcome];
  href: string;
}

const STORIES: SuccessStory[] = [
  {
    id: "fynito",
    category: "Hyperlocal Delivery · Mobile & Web Platform",
    headline: "Fynito: Sub-15 Minute Food Delivery & Live Rider Dispatch Core",
    scenario:
      "Growing regional food delivery operator struggled with delayed rider assignments, stale GPS pings, and manual merchant payout reconciliation across peak lunch & dinner surges.",
    solution:
      "Divanex engineered a React Native + Next.js dispatch engine using Socket.io live telemetry, dynamic geofencing, automated kitchen timers, and Stripe split-payouts.",
    highlights: ["Socket.io Live GPS", "Auto Rider Batching", "Dynamic Surge Engine", "React Native + Next.js"],
    outcomes: [
      { value: "<120ms", label: "GPS Ping Latency", pct: 96, color: "#60A5FA" },
      { value: "99.9%", label: "Dispatch Uptime", pct: 99, color: "#34D399" },
      { value: "100%", label: "IP Transferred", pct: 100, color: "#FB923C" },
    ],
    href: "/portfolio",
  },
  {
    id: "magnus",
    category: "Healthcare & HMIS · Clinical Collaboration Network",
    headline: "Magnus Partners: HIPAA-Ready Clinical & Diagnostic Network",
    scenario:
      "Multi-clinic providers faced 72-hour turnaround delays sharing patient imaging, pathology reports, and specialist consult notes across disconnected hospital systems.",
    solution:
      "Built a HIPAA-aligned clinical collaboration platform on Next.js, Python FastAPI, HL7 FHIR v4, and PostgreSQL Row-Level Security with encrypted case timelines.",
    highlights: ["HL7 FHIR v4", "PostgreSQL RLS", "Python FastAPI", "HIPAA & ABDM Ready"],
    outcomes: [
      { value: "16×", label: "Faster Turnaround", pct: 94, color: "#34D399" },
      { value: "4.5h", label: "Down From 72h", pct: 92, color: "#60A5FA" },
      { value: "Zero", label: "Data Breaches", pct: 100, color: "#A78BFA" },
    ],
    href: "/services/hospital-healthcare-management",
  },
  {
    id: "evtor",
    category: "Connected Mobility · EV Charging Infrastructure",
    headline: "Evtor: Smart EV Charging Network & OCPP 2.0.1 Telemetry",
    scenario:
      "EV charging network needed reliable real-time connector visibility, instant QR-code session starts, and automated wallet billing across hundreds of distributed chargers.",
    solution:
      "Architected an OCPP 2.0.1 + MQTT broker backend backed by TimescaleDB and Redis, paired with a 60 FPS React Native driver app and CPO operations console.",
    highlights: ["OCPP 2.0.1", "MQTT + TimescaleDB", "2.4s QR Charge Start", "Dynamic kWh Tariffs"],
    outcomes: [
      { value: "2.4s", label: "QR-to-Charge Start", pct: 95, color: "#34D399" },
      { value: "99.8%", label: "Station Sync Rate", pct: 98, color: "#60A5FA" },
      { value: "40%", label: "Faster Billing Ops", pct: 86, color: "#FB923C" },
    ],
    href: "/live-demo",
  },
  {
    id: "our-pg",
    category: "PropTech SaaS · Multi-Property Coliving OS",
    headline: "Our PG: Automated Coliving Operations & Razorpay AutoPay",
    scenario:
      "Coliving operators managing dozens of hostels lost hours every month to double-booked beds, manual rent reminders, and spreadsheet-based electricity billing.",
    solution:
      "Delivered a Flutter + Next.js coliving SaaS with a visual bed occupancy matrix, automated Razorpay AutoPay & WhatsApp reminders, and biometric check-in sync.",
    highlights: ["Visual Bed Matrix", "Razorpay AutoPay", "WhatsApp Reminders", "Flutter + Next.js"],
    outcomes: [
      { value: "0", label: "Double Bookings", pct: 100, color: "#34D399" },
      { value: "85%", label: "Less Admin Overhead", pct: 85, color: "#60A5FA" },
      { value: "3×", label: "Faster Rent Collection", pct: 91, color: "#FB923C" },
    ],
    href: "/live-demo",
  },
];

function CircularKpiRing({ value, label, pct, color }: StoryOutcome) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-18 h-18 sm:w-22 sm:h-22 flex items-center justify-center">
        <svg className="w-18 h-18 sm:w-22 sm:h-22 -rotate-90" viewBox="0 0 84 84" aria-hidden="true">
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="5"
          />
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />
        </svg>
        <span className="absolute text-[13px] sm:text-[15px] font-semibold text-white">{value}</span>
      </div>
      <span className="text-[11px] sm:text-[11.5px] text-[#CBD5E1] mt-2 leading-snug max-w-[96px]">
        {label}
      </span>
    </div>
  );
}

export default function SuccessStoriesCarouselSection() {
  const [index, setIndex] = useState(0);
  const story = STORIES[index];

  const prev = () => setIndex((i) => (i === 0 ? STORIES.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === STORIES.length - 1 ? 0 : i + 1));

  return (
    <section className="relative bg-[#F8FAFF] border-y border-[#E5E7EB] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Header Row + Prev/Next Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-[680px]">
            <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
              CLIENT SUCCESS STORIES
            </div>
            <h2
              className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] text-[#111827]"
              style={{ color: "#111827" }}
            >
              How Divanex Software Drives Measurable Business Impact
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[13px] font-mono text-[#6B7280] mr-1">
              0{index + 1} / 0{STORIES.length}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous case study"
              className="w-11 h-11 rounded-full bg-white border border-[#D1D5DB] hover:border-[#2563EB] hover:bg-[#2563EB] text-[#111827] hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-2xs"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next case study"
              className="w-11 h-11 rounded-full bg-white border border-[#D1D5DB] hover:border-[#2563EB] hover:bg-[#2563EB] text-[#111827] hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-2xs"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Split Case Study Card */}
        <div className="rounded-[24px] bg-white border border-[#E5E7EB] shadow-[0_14px_45px_rgba(15,23,42,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Scenario → Solution → Highlights */}
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[11.5px] font-semibold text-[#2563EB] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                {story.category}
              </span>

              <h3
                className="text-[24px] sm:text-[28px] leading-[1.25] text-[#111827] mb-6"
                style={{ color: "#111827" }}
              >
                {story.headline}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div className="rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] p-4">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-1.5">
                    THE SCENARIO
                  </div>
                  <p className="text-[13.5px] text-[#4B5563] leading-relaxed">{story.scenario}</p>
                </div>

                <div className="rounded-2xl bg-[#F8FAFF] border border-[#DBEAFE] p-4">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-1.5">
                    THE SOLUTION
                  </div>
                  <p className="text-[13.5px] text-[#374151] leading-relaxed">{story.solution}</p>
                </div>
              </div>

              <div>
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-2.5">
                  ENGINEERING HIGHLIGHTS
                </div>
                <div className="flex flex-wrap gap-2">
                  {story.highlights.map((chip) => (
                    <span
                      key={chip}
                      className="px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-[12px] font-medium border border-[#DBEAFE]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F3F4F6] flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-1.5">
                {STORIES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setIndex(idx)}
                    aria-label={`View ${s.id}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === index ? "w-7 bg-[#2563EB]" : "w-2 bg-[#D1D5DB] hover:bg-[#93C5FD]"
                    }`}
                  />
                ))}
              </div>

              <Link
                href={story.href}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <span>Explore Full Case Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: Dark Navy Outcomes Panel with 3 Circular KPI Rings */}
          <div className="lg:col-span-5 bg-[#050B1E] text-white p-7 sm:p-10 relative overflow-hidden flex flex-col justify-between">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 80% 15%, rgba(37,99,235,0.38), transparent 60%), radial-gradient(circle at 20% 85%, rgba(16,185,129,0.22), transparent 55%)",
              }}
            />

            <div className="relative z-10">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#93C5FD] mb-2">
                THE OUTCOMES
              </div>
              <p className="text-[14px] text-[#CBD5E1] mb-8">
                Verified production metrics achieved after full deployment and 100% source code
                handover.
              </p>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 py-4">
                {story.outcomes.map((o) => (
                  <CircularKpiRing key={o.label} {...o} />
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-[12.5px] text-[#94A3B8]">
              <span>Production Deployed • 100% IP Owned</span>
              <Link
                href="/contact"
                className="text-[#60A5FA] hover:text-white font-semibold"
              >
                Build Similar →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
