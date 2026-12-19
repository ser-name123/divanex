"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Bot,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Sparkles,
  ShoppingBag,
  Stethoscope,
  Building2,
  GraduationCap,
  Landmark,
  Truck,
  Globe,
  MessageCircle,
  Camera,
  Smartphone,
  Mail,
  Send,
  AlertTriangle,
  UserCheck,
  ChevronDown,
  Zap,
  Layers,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* 1. INDUSTRY USE CASES (6 VERTICALS x 3 REALISTIC EXAMPLE CONVERSATIONS)    */
/* -------------------------------------------------------------------------- */
const INDUSTRY_BOTS = [
  {
    id: "ecommerce",
    label: "E-Commerce",
    icon: ShoppingBag,
    botName: "E-Commerce Bot",
    tagline: "Automates product discovery, order tracking, returns & instant exchanges.",
    roiBadge: "35% increase in checkout conversion",
    accent: "#2563EB",
    softBg: "#EFF6FF",
    border: "#BFDBFE",
    examples: [
      {
        user: "I ordered #DV-5521 (Blue Crew Neck, Size M). Can I exchange it for Size L?",
        bot: "Done! Order #DV-5521 qualifies for a free instant exchange. I’ve emailed your prepaid return label and queued Size L for dispatch within 24 hours — track it on the same link.",
      },
      {
        user: "Do you have waterproof trail shoes under ₹4,500 in UK 9?",
        bot: "Yes — 3 in-stock matches! Our top pick is the Apex Trail Pro (₹3,890, 4.9★, ships today). Want me to apply code FIRST10 and generate a 1-tap UPI checkout link?",
      },
      {
        user: "Where is my order #DV-5489? It was supposed to arrive today.",
        bot: "Your parcel left the Jaipur hub at 8:15 AM and is 3 stops away with courier Ravi (+91-98XXX-XXXX). Live ETA: 2:40 PM today.",
      },
    ],
    handles: [
      "Real-time order tracking & courier ETA lookups",
      "Instant size exchanges, returns & refund status",
      "AI product recommendations by budget & size",
      "Abandoned-cart recovery over WhatsApp Cloud API",
      "1-tap Stripe / Razorpay / UPI checkout links",
      "Automated GST invoice PDF retrieval",
    ],
  },
  {
    id: "healthcare",
    label: "Healthcare",
    icon: Stethoscope,
    botName: "Healthcare & HMIS Bot",
    tagline: "ABDM & HIPAA-ready appointment booking, lab reports & patient triage.",
    roiBadge: "70% reduction in front-desk call volume",
    accent: "#059669",
    softBg: "#EFFBF4",
    border: "#A7F3D0",
    examples: [
      {
        user: "Need an orthopedic consultation with Dr. Mehta tomorrow morning.",
        bot: "Dr. Mehta has slots at 10:30 AM and 11:15 AM tomorrow (OPD Wing B). Shall I confirm 10:30 AM and send your digital token on WhatsApp?",
      },
      {
        user: "Are my CBC and Lipid Profile lab reports ready?",
        bot: "Verified via OTP! Both reports from today’s lab visit are ready. I’ve attached the encrypted PDF and flagged your follow-up reminder with Dr. Kapoor.",
      },
      {
        user: "Is cashless Star Health insurance accepted for knee arthroscopy?",
        bot: "Yes, Star Health is on our cashless TPA panel. Upload your policy card here and I’ll initiate pre-authorization with our TPA desk immediately.",
      },
    ],
    handles: [
      "24/7 doctor OPD slot booking & rescheduling",
      "OTP-verified lab report & prescription delivery",
      "Pre-visit symptom intake & department routing",
      "TPA / cashless insurance eligibility checks",
      "Automated post-discharge medication reminders",
      "HIPAA & ABDM-aligned encrypted audit logging",
    ],
  },
  {
    id: "realestate",
    label: "Real Estate",
    icon: Building2,
    botName: "Real Estate & PropTech Bot",
    tagline: "Qualifies high-intent buyers, shares 3D tours & books site visits 24/7.",
    roiBadge: "3.2× more qualified site visits booked",
    accent: "#7C3AED",
    softBg: "#F5F3FF",
    border: "#DDD6FE",
    examples: [
      {
        user: "Looking for a 3BHK near Vaishali Nagar under ₹1.2 Cr, ready to move.",
        bot: "We have 2 RERA-approved ready-to-move 3BHK units matching your budget (1,680 sq.ft & 1,820 sq.ft). Would you like the 3D floor tour PDF or a Saturday site visit?",
      },
      {
        user: "What is the monthly EMI for ₹90L loan over 20 years?",
        bot: "At 8.5% p.a., your estimated EMI is ₹78,104/month. Want me to connect you with our home-loan desk for instant pre-approval?",
      },
      {
        user: "Can I pay my Our PG monthly rent and get the receipt?",
        bot: "Sure! Your October rent (₹14,500) Razorpay AutoPay link is ready. Once paid, your GST receipt will be sent automatically on WhatsApp.",
      },
    ],
    handles: [
      "Instant lead qualification by budget, BHK & location",
      "Automated brochure, RERA & 3D floor-plan delivery",
      "Site visit scheduling synced to broker calendars",
      "Mortgage / EMI calculation & bank pre-checks",
      "Coliving / PG rent reminders & tenant ticketing",
      "Zero-delay CRM sync (HubSpot, Salesforce, Custom)",
    ],
  },
  {
    id: "edtech",
    label: "EdTech",
    icon: GraduationCap,
    botName: "EdTech & Admissions Bot",
    tagline: "Automates course counseling, fee installments & 24/7 student doubt solving.",
    roiBadge: "48% higher admission inquiry conversion",
    accent: "#EA580C",
    softBg: "#FFF7ED",
    border: "#FED7AA",
    examples: [
      {
        user: "Which cohort is best if I’m a working developer learning AI engineering?",
        bot: "Our Weekend Applied AI Cohort (12 weeks, live Sat–Sun sessions) fits working devs best. Next batch starts May 10 — want the syllabus PDF & EMI options?",
      },
      {
        user: "How do I pay my semester 2 fee installment?",
        bot: "Student ID #ED-2041 verified. Installment 2 (₹22,000) is due May 5. Here’s your instant UPI/Card link — receipt updates in your LMS portal immediately.",
      },
      {
        user: "Where can I find yesterday’s System Design recording?",
        bot: "Here’s the direct link to Module 4: Distributed Caching (1h 18m) plus the timestamped AI summary notes and practice quiz.",
      },
    ],
    handles: [
      "24/7 admissions counseling & syllabus delivery",
      "Automated fee installment links & due reminders",
      "AI tutor grounded on your course videos & PDFs",
      "Demo class booking with counselor calendar sync",
      "Student attendance & exam schedule lookups",
      "Parent WhatsApp alerts & certificate verification",
    ],
  },
  {
    id: "fintech",
    label: "Banking & Finance",
    icon: Landmark,
    botName: "Fintech & Lending Bot",
    tagline: "Automates KYC onboarding, loan eligibility checks & ledger queries securely.",
    roiBadge: "62% faster borrower KYC completion",
    accent: "#0F766E",
    softBg: "#F0FDFA",
    border: "#99F6E4",
    examples: [
      {
        user: "Check my business loan eligibility for ₹15 Lakhs.",
        bot: "Let’s check in 60 seconds — share your monthly turnover and GST vintage. Based on your inputs, I’ll calculate your indicative rate and required docs.",
      },
      {
        user: "Why is my payout settlement #TX-9021 still pending?",
        bot: "Settlement #TX-9021 (₹1,42,500) cleared bank verification at 11:04 AM and is queued in the 2:00 PM NEFT/IMPS batch. UTR will arrive via SMS & WhatsApp.",
      },
      {
        user: "Send my FY 2025–26 interest certificate.",
        bot: "OTP verified! I’ve generated your digitally signed FY 2025–26 Interest Certificate PDF and emailed a copy to your registered address.",
      },
    ],
    handles: [
      "Guided KYC/AML document upload & OCR verification",
      "Instant loan eligibility & EMI schedule previews",
      "Real-time transaction, UTR & payout status lookups",
      "OTP-gated statements & tax certificate downloads",
      "Suspicious activity freeze & fraud-desk escalation",
      "Zero-hallucination compliance guardrails",
    ],
  },
  {
    id: "logistics",
    label: "Logistics & EV",
    icon: Truck,
    botName: "Logistics & Mobility Bot",
    tagline: "Real-time AWB tracking, e-POD retrieval, driver support & EV station help.",
    roiBadge: "75% fewer WISMO support tickets",
    accent: "#1D4ED8",
    softBg: "#EFF6FF",
    border: "#BFDBFE",
    examples: [
      {
        user: "Track AWB #LG-884120 and send the signed POD.",
        bot: "Shipment #LG-884120 was delivered at 10:42 AM today (received by Rajesh V.). Here’s your timestamped digital e-POD photo and signature PDF.",
      },
      {
        user: "Charger #EV-104 at Cyber Hub isn’t starting my session.",
        bot: "I ran a live OCPP diagnostic on Connector B (#EV-104) and triggered a remote soft reset. It’s back online — tap ‘Start Charge’ now or use Bay #EV-105 right beside it.",
      },
      {
        user: "Need a freight quote for 800kg Jaipur to Mumbai express.",
        bot: "Express FTL/PTL quote for 800kg (Jaipur → Mumbai, 36h SLA): ₹11,400 + GST. Shall I lock pickup for tomorrow 9 AM?",
      },
    ],
    handles: [
      "Instant AWB / shipment tracking & live ETA links",
      "Automated digital e-POD & freight invoice retrieval",
      "Instant freight rate calculation & pickup booking",
      "Live EV charger diagnostics & remote session help",
      "Driver WhatsApp onboarding & route exception alerts",
      "Seamless TMS / ERP webhook integration",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* 2. 6-STEP RAG ARCHITECTURE PIPELINE                                        */
/* -------------------------------------------------------------------------- */
const RAG_STEPS = [
  {
    step: "01",
    title: "Omnichannel User Message",
    desc: "Ingests text, voice notes, images, and structured payloads uniformly from every customer touchpoint.",
    pills: ["Web SDK", "WhatsApp Cloud API", "Instagram DM", "REST Webhooks"],
    color: "#2563EB",
  },
  {
    step: "02",
    title: "Intent & Guardrail Router",
    desc: "Classifies user intent, detects sentiment/PII, and selects the optimal model for speed and cost.",
    pills: ["GPT-4o", "Claude 3.5", "Gemini", "PII Redaction"],
    color: "#7C3AED",
  },
  {
    step: "03",
    title: "Tenant-Isolated Knowledge Retrieval",
    desc: "Hybrid vector + keyword search across your PDFs, SOPs, product catalogs, and SQL databases.",
    pills: ["pgvector", "PostgreSQL RLS", "Pinecone", "Hybrid BM25"],
    color: "#059669",
  },
  {
    step: "04",
    title: "Grounded Response Generation",
    desc: "Synthesizes concise, brand-aligned replies strictly from retrieved facts with confidence scoring.",
    pills: ["RAG Pipeline", "LangChain", "Citation Lock", "Confidence Gate"],
    color: "#EA580C",
  },
  {
    step: "05",
    title: "Live Action Execution",
    desc: "Calls your ERP, HMIS, CRM, or payment APIs to book slots, process exchanges, or create tickets.",
    pills: ["REST / GraphQL", "Razorpay / Stripe", "ERP Webhooks", "CRM Sync"],
    color: "#0284C7",
  },
  {
    step: "06",
    title: "Context-Rich Human Handoff",
    desc: "Transfers complex or sensitive conversations with a full AI summary straight to your live agents.",
    pills: ["Freshdesk", "Zendesk", "Intercom", "Custom Agent Desk"],
    color: "#10B981",
  },
];

/* -------------------------------------------------------------------------- */
/* 3. DEPLOYMENT CHANNELS EXPLORER                                            */
/* -------------------------------------------------------------------------- */
const CHANNELS = [
  {
    id: "website",
    label: "Website",
    icon: Globe,
    title: "Website Widget",
    reach: "Instant on-site conversion",
    embed: "One lightweight JS snippet",
    setupTime: "15 minutes",
    capabilities: [
      "Custom brand theme matching your UI",
      "Proactive page-aware triggers (pricing/checkout)",
      "Rich product cards, carousels & quick-reply buttons",
      "File & image upload support inside chat",
      "Lead capture forms synced to your CRM",
      "Zero Core Web Vitals slowdown (async load)",
    ],
    bestFor:
      "SaaS products, e-commerce storefronts, B2B lead generation, and real estate portals looking to convert anonymous visitors into qualified demos or orders 24/7.",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    icon: MessageCircle,
    title: "WhatsApp Business Cloud API",
    reach: "2B+ active global users",
    embed: "Official Meta Cloud API",
    setupTime: "24–48 hours",
    capabilities: [
      "Verified green-tick ready official API integration",
      "Interactive list menus, quick buttons & catalogs",
      "Automated PDF invoices, lab reports & brochures",
      "Voice note transcription & multilingual replies",
      "Abandoned-cart & rent/fee AutoPay reminders",
      "Seamless live agent takeover in shared inbox",
    ],
    bestFor:
      "High-touch B2C & B2B teams across India, UAE, UK & APAC where customers already prefer WhatsApp for support, bookings, order updates, and payments.",
  },
  {
    id: "instagram",
    label: "Instagram",
    icon: Camera,
    title: "Instagram DM & Comments",
    reach: "Social commerce automation",
    embed: "Meta Graph API",
    setupTime: "1–2 hours",
    capabilities: [
      "Instant DM reply triggered by Reel/Post comments",
      "Story mention auto-responses & coupon delivery",
      "In-DM product discovery & checkout links",
      "Lead qualification straight from ad click-to-DM",
      "Unified customer profile synced with WhatsApp",
      "Human escalation for influencer & VIP inquiries",
    ],
    bestFor:
      "D2C brands, clinics, real estate agencies, and edtech creators running Meta ads who want instant 24/7 DM conversion without losing warm leads.",
  },
  {
    id: "mobile",
    label: "Mobile App",
    icon: Smartphone,
    title: "iOS & Android In-App SDK",
    reach: "Native 60 FPS experience",
    embed: "React Native / Flutter SDK",
    setupTime: "1–2 days",
    capabilities: [
      "Authenticated user context (no re-asking email/ID)",
      "Deep-link navigation to in-app screens & orders",
      "Push notification alerts on agent replies",
      "Offline message queuing & retry sync",
      "Voice input & camera/receipt attachment",
      "Consistent dark & light mode styling",
    ],
    bestFor:
      "Food delivery, EV charging, fintech wallets, coliving apps, and telehealth apps needing authenticated in-app concierge support.",
  },
  {
    id: "email",
    label: "Email",
    icon: Mail,
    title: "Smart Email Triage & Auto-Reply",
    reach: "Zero-backlog support inbox",
    embed: "IMAP / SMTP / Helpdesk API",
    setupTime: "1 day",
    capabilities: [
      "Reads attachments (PDF invoices, RFQs, claims)",
      "Drafts or auto-sends grounded replies with citations",
      "Auto-tags priority, sentiment & department routing",
      "Extracts structured order/lead data into ERP/CRM",
      "Human-in-the-loop approval mode for sensitive mail",
      "Works with Gmail, Outlook, Freshdesk & Zendesk",
    ],
    bestFor:
      "B2B distributors, logistics operators, and enterprise support desks handling high-volume RFQ, billing, and shipment emails.",
  },
  {
    id: "telegram",
    label: "Telegram / Slack",
    icon: Send,
    title: "Telegram & Internal Slack Bots",
    reach: "Instant ops & team copilot",
    embed: "Bot API / Slack App",
    setupTime: "2–4 hours",
    capabilities: [
      "Query live ERP inventory, sales & SQL metrics in chat",
      "Approve POs, leaves & refunds directly in Slack",
      "Automated daily KPI digests & anomaly alerts",
      "Internal SOP & engineering runbook Q&A",
      "Role-gated channel permissions",
      "Full audit log of every executed command",
    ],
    bestFor:
      "Founders, ops managers, and engineering teams wanting a private AI copilot inside Slack or Telegram wired directly to their internal databases.",
  },
];

/* -------------------------------------------------------------------------- */
/* 4. ESCALATION TRIGGERS & BOT VS HUMAN TABLE                                */
/* -------------------------------------------------------------------------- */
const ESCALATION_TRIGGERS = [
  {
    trigger: "Negative sentiment or frustration detected",
    action: "Route immediately to a senior support specialist with full context",
  },
  {
    trigger: "High-value deal or order (> ₹50,000 / $1,000)",
    action: "Escalate live to an account executive with lead score & transcript",
  },
  {
    trigger: "Legal, medical emergency, or compliance phrase",
    action: "Pause automation, flag compliance officer & display priority hotline",
  },
  {
    trigger: "Low retrieval confidence or 2 unresolved turns",
    action: "Auto-handoff with concise AI summary — never guess or hallucinate",
  },
  {
    trigger: "Customer explicitly asks for a human",
    action: "Instant queue transfer with < 30 second target agent pickup",
  },
  {
    trigger: "After-hours complex inquiry",
    action: "Capture verified details, create ticket & book morning callback slot",
  },
];

const BOT_VS_HUMAN = [
  ["Order tracking, ETA & delivery updates", "Complex multi-party refund disputes"],
  ["Appointment, demo & site-visit booking", "High-ticket enterprise negotiation calls"],
  ["24/7 multilingual FAQ & policy answers", "Sensitive escalations requiring empathy"],
  ["Instant lead capture & CRM enrichment", "Custom architecture & bespoke scoping"],
  ["PDF invoices, lab reports & e-POD lookup", "Legal, compliance & policy exceptions"],
  ["Abandoned-cart & AutoPay reminders", "Strategic VIP account management"],
];

/* -------------------------------------------------------------------------- */
/* 5. PACKAGES & FAQS                                                         */
/* -------------------------------------------------------------------------- */
const PACKAGES = [
  {
    name: "STARTER BOT",
    channels: "1 channel (Website or WhatsApp)",
    timeline: "Live in 5–7 business days",
    ideal: "SMBs & clinics automating FAQs, bookings & lead capture",
    featured: false,
    accent: "#2563EB",
    included: [
      "Custom RAG knowledge base (PDFs, URLs, FAQs)",
      "Website widget or WhatsApp Business Cloud API",
      "Lead capture form + email / Google Sheet sync",
      "Confidence guardrails & hallucination prevention",
      "Basic analytics & conversation transcript dashboard",
      "100% source code & cloud deployment ownership",
    ],
    notIncluded: [
      "Live ERP / HMIS / payment API actions",
      "Multi-channel shared agent inbox",
    ],
  },
  {
    name: "GROWTH BOT",
    badge: "MOST POPULAR",
    channels: "3 channels (Web + WhatsApp + Instagram/App)",
    timeline: "Live in 2–3 weeks",
    ideal: "Growing SaaS, D2C, real estate & healthcare teams needing CRM + actions",
    featured: true,
    accent: "#2563EB",
    included: [
      "Everything in Starter Bot + unified omnichannel brain",
      "Live API actions (order lookup, bookings, PDF quotes)",
      "Native CRM sync (HubSpot, Salesforce, Custom ERP)",
      "Smart sentiment escalation & human handoff desk",
      "Automated WhatsApp reminders & follow-up flows",
      "Multilingual support (English, Hindi + regional/global)",
      "100% source code & zero per-seat licence fees",
    ],
    notIncluded: ["Dedicated voice AI telephony & on-prem LLM hosting"],
  },
  {
    name: "ENTERPRISE AI SUITE",
    channels: "Unlimited channels + Voice & Internal Copilots",
    timeline: "Live in 4–6 weeks",
    ideal: "Enterprises, hospitals & fintechs with strict compliance & custom workflows",
    featured: false,
    accent: "#F97316",
    included: [
      "Multi-model routing (GPT-4o + Claude + private LLM)",
      "Deep ERP, HMIS, Core Banking & SQL read/write tools",
      "PostgreSQL RLS tenant isolation & PII redaction",
      "HIPAA, ABDM & SOC 2–aligned audit logging",
      "AI Voice Agent + WhatsApp + Web + Mobile + Slack",
      "Automated evaluation suite & 99.9% uptime SLA",
      "Dedicated senior engineer & 30-day free hypercare",
    ],
    notIncluded: [],
  },
];

const CHATBOT_FAQS = [
  {
    q: "How is a Divanex RAG AI Chatbot different from ManyChat or rule-based bots?",
    a: "Rule-based bots break the moment a customer phrases something outside a rigid button tree. Our RAG AI chatbots understand natural intent across 90+ languages, retrieve verified answers from your actual documents and APIs, execute real actions (bookings, exchanges, invoices), and escalate seamlessly to humans.",
  },
  {
    q: "How do you prevent AI hallucinations?",
    a: "Every response passes through strict retrieval grounding and confidence thresholds. If your knowledge base or live API doesn’t contain the answer, the bot never invents facts — it gracefully clarifies or escalates to your team with a summary.",
  },
  {
    q: "Can it integrate with our existing ERP, HMIS, CRM, or payment gateway?",
    a: "Yes. We build secure REST/GraphQL tool connectors into custom ERPs, hospital HMIS, HubSpot, Salesforce, Zoho, Shopify, Stripe, and Razorpay so the bot can read live status and trigger approved actions.",
  },
  {
    q: "Do we own the source code, prompts, and conversation data?",
    a: "100%. Unlike third-party SaaS chatbot platforms that charge per-resolution markups and lock your data, Divanex deploys directly into your cloud account with full source code and IP transfer.",
  },
  {
    q: "How does the Free 48-Hour Prototype work?",
    a: "Share your website URL or 5–10 FAQ/product PDFs. Within 48 working hours, our engineers spin up a private working prototype trained on your real content so you can test accuracy before committing.",
  },
  {
    q: "Is customer data secure for healthcare or financial use cases?",
    a: "Yes. We enforce PII redaction before LLM calls, zero-retention enterprise API endpoints (or private self-hosted LLMs), PostgreSQL Row-Level Security, and encrypted audit trails aligned with HIPAA, ABDM, and SOC 2 standards.",
  },
];

export default function AiChatbotClient() {
  const [activeIndustry, setActiveIndustry] = useState(INDUSTRY_BOTS[0].id);
  const [activeExampleIdx, setActiveExampleIdx] = useState(0);
  const [activeChannel, setActiveChannel] = useState(CHANNELS[0].id);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const currentIndustry =
    INDUSTRY_BOTS.find((i) => i.id === activeIndustry) ?? INDUSTRY_BOTS[0];
  const currentExample =
    currentIndustry.examples[activeExampleIdx] ?? currentIndustry.examples[0];
  const currentChannel =
    CHANNELS.find((c) => c.id === activeChannel) ?? CHANNELS[0];

  const handleSelectIndustry = (id: string) => {
    setActiveIndustry(id);
    setActiveExampleIdx(0);
  };

  return (
    <div className="relative min-h-screen bg-white text-[#111827] selection:bg-[#2563EB] selection:text-white overflow-x-hidden">
      <Navbar />

      <main>
        <div>
          {/* 1. HERO SECTION — Dark Cosmic Gradient + Transactional Chat Mockup */}
          <section className="relative bg-[#050B1E] text-white overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 60% 50% at 20% 20%, rgba(37,99,235,0.36), transparent 70%), radial-gradient(ellipse 45% 45% at 80% 70%, rgba(124,58,237,0.24), transparent 65%), radial-gradient(ellipse 40% 35% at 75% 15%, rgba(16,185,129,0.16), transparent 60%)",
              }}
            />

            <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 lg:pt-40 pb-16 sm:pb-20">
              {/* Back Breadcrumb */}
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-[12px] text-[#CBD5E1] mb-6 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Copy */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2563EB] text-white text-[11px] font-semibold uppercase tracking-[0.14em]">
                      <Bot className="w-3.5 h-3.5" />
                      AI DEVELOPMENT
                    </span>
                    <span className="text-[13px] text-[#93C5FD] font-medium">
                      RAG Chatbots &amp; Conversational AI Agents
                    </span>
                  </div>

                  <h1
                    className="text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.12] tracking-[-0.025em] text-white mb-5"
                    style={{ color: "#FFFFFF" }}
                  >
                    AI Chatbots That{" "}
                    <span className="bg-gradient-to-r from-[#60A5FA] via-[#A78BFA] to-[#34D399] bg-clip-text text-transparent">
                      Understand, Act
                    </span>{" "}
                    &amp; Convert
                  </h1>

                  <p className="text-[15.5px] sm:text-[17px] leading-[1.7] text-[#CBD5E1] max-w-[630px] mb-7">
                    Production-grade AI chatbots trained on your live business data — deployed
                    across Website, WhatsApp, Instagram, and Mobile Apps. Automates 80% of queries,
                    executes real API actions, and hands off to humans seamlessly.
                  </p>

                  {/* 3 Hero Mini-Stats */}
                  <div className="grid grid-cols-3 gap-3 max-w-[460px] mb-8">
                    {[
                      { val: "80%", label: "Queries automated" },
                      { val: "<500ms", label: "Response time" },
                      { val: "90+", label: "Languages" },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="rounded-xl bg-white/[0.05] border border-white/12 px-4 py-3 backdrop-blur-xs"
                      >
                        <div className="text-[20px] sm:text-[22px] font-semibold text-white leading-none">
                          {s.val}
                        </div>
                        <div className="text-[11.5px] text-[#94A3B8] mt-1">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Dual CTAs */}
                  <div className="flex flex-wrap items-center gap-3.5">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-semibold shadow-[0_8px_24px_rgba(37,99,235,0.4)] transition-all"
                    >
                      <span>Get a Free 48h Prototype</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/live-demo"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/25 text-white text-[14.5px] font-medium transition-all"
                    >
                      <span>See Live Demos</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Right: Transactional "Divanex AI Assistant" Chat Mockup + 2 Floating Telemetry Badges */}
                <div className="lg:col-span-5 relative py-4">
                  {/* Top-Right Floating Badge */}
                  <div className="anim-float-slow hidden sm:flex items-center gap-2.5 absolute -top-2 -right-2 z-20 rounded-xl bg-[#0D1A3B]/95 border border-[#3B82F6]/40 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
                    <span className="w-8 h-8 rounded-lg bg-[#10B981]/20 text-[#34D399] flex items-center justify-center">
                      <Zap className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-[12.5px] font-semibold text-white leading-tight">
                        84% resolved by bot
                      </div>
                      <div className="text-[10.5px] text-[#94A3B8]">Only 16% need human agent</div>
                    </div>
                  </div>

                  {/* Chat Window */}
                  <div className="rounded-[22px] bg-[#0B142E] border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.55)] overflow-hidden">
                    <div className="px-5 py-4 bg-[#111E42] border-b border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center text-white">
                          <Bot className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-white">
                            Divanex AI Concierge
                          </div>
                          <div className="text-[11px] text-[#34D399] flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                            Online · Replies instantly
                          </div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-white/10 text-[10.5px] font-mono text-[#93C5FD]">
                        RAG + API
                      </span>
                    </div>

                    <div className="p-5 space-y-3.5 text-[13px]">
                      <div className="flex justify-end">
                        <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-[#2563EB] text-white px-4 py-2.5 leading-relaxed">
                          Hi! Order #5521 (Blue Crew Neck, Size M) is a bit tight. Can I swap it
                          for Size L?
                        </div>
                      </div>

                      <div className="flex justify-start">
                        <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white/[0.08] border border-white/10 text-[#E2E8F0] px-4 py-3 leading-relaxed space-y-2">
                          <p>
                            Done! Order <strong className="text-white">#5521</strong> qualifies for
                            a free instant exchange.
                          </p>
                          <div className="rounded-xl bg-[#050B1E]/70 border border-[#10B981]/30 p-2.5 text-[12px] space-y-1">
                            <div className="text-[#34D399] font-semibold">
                              ✓ Exchange #EX-8841 Confirmed
                            </div>
                            <div className="text-[#CBD5E1]">
                              • Prepaid return label emailed &amp; sent on WhatsApp
                            </div>
                            <div className="text-[#CBD5E1]">
                              • Size L ships within 24 hrs — same tracking link
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 flex items-center gap-2 rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-2.5 text-[12.5px] text-[#64748B]">
                        <span className="flex-1">Type a message or ask about your order...</span>
                        <span className="w-7 h-7 rounded-lg bg-[#2563EB] text-white flex items-center justify-center">
                          <Send className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom-Left Floating Badge */}
                  <div className="anim-float-delayed hidden sm:flex items-center gap-2.5 absolute -bottom-2 -left-3 z-20 rounded-xl bg-[#0D1A3B]/95 border border-white/15 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
                    <span className="w-8 h-8 rounded-lg bg-[#2563EB]/25 text-[#60A5FA] flex items-center justify-center">
                      <Clock className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-[12.5px] font-semibold text-white leading-tight">
                        Avg. response: 380ms
                      </div>
                      <div className="text-[10.5px] text-[#94A3B8]">
                        Across 6 channels simultaneously
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Attached Dark KPI Strip */}
            <div className="relative z-10 bg-[#08122E] border-t border-white/10">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
                {[
                  { v: "80%", l: "Queries resolved without human" },
                  { v: "6+", l: "Channels deployed simultaneously" },
                  { v: "<500ms", l: "Average AI response latency" },
                  { v: "99.9%", l: "Enterprise uptime SLA" },
                ].map((k) => (
                  <div key={k.l} className="pt-3 sm:pt-0 lg:pl-6 first:pl-0">
                    <div className="text-[24px] sm:text-[28px] font-medium text-white leading-none">
                      {k.v}
                    </div>
                    <div className="text-[12.5px] text-[#94A3B8] mt-1.5">{k.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 2. TWO-LEVEL INTERACTIVE INDUSTRY USE CASES */}
          <section className="relative bg-white">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
              <div className="text-center max-w-[780px] mx-auto mb-10">
                <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
                  INDUSTRY USE CASES
                </div>
                <h2
                  className="text-[30px] sm:text-[40px] text-[#111827] mb-3"
                  style={{ color: "#111827" }}
                >
                  Built for Your Industry, Not a Generic Bot
                </h2>
                <p className="text-[15.5px] text-[#4B5563]">
                  Pick your industry and toggle real customer transcripts to see how Divanex bots
                  handle complex workflows autonomously.
                </p>
              </div>

              {/* Level 1: 6 Industry Pill Tabs (swipeable on mobile) */}
              <div className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2 mb-10 overflow-x-auto scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
                {INDUSTRY_BOTS.map((ind) => {
                  const Icon = ind.icon;
                  const active = ind.id === activeIndustry;
                  return (
                    <button
                      key={ind.id}
                      type="button"
                      onClick={() => handleSelectIndustry(ind.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13.5px] font-medium border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? "bg-[#2563EB] border-[#2563EB] text-white shadow-[0_8px_20px_rgba(37,99,235,0.28)]"
                          : "bg-white border-[#E5E7EB] text-[#374151] hover:border-[#BFDBFE] hover:bg-[#EFF6FF]/60 hover:text-[#2563EB]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{ind.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* 2-Column Interactive Showcase Card */}
              <div className="rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_14px_45px_rgba(15,23,42,0.06)] p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Bot Info + ROI Badge + 3 Example Sub-Tabs + Mini Chat */}
                  <div className="lg:col-span-6 space-y-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h3
                          className="text-[24px] text-[#111827]"
                          style={{ color: "#111827" }}
                        >
                          {currentIndustry.botName}
                        </h3>
                        <span
                          className="px-3 py-1 rounded-full text-[12px] font-semibold"
                          style={{
                            backgroundColor: currentIndustry.softBg,
                            color: currentIndustry.accent,
                            border: `1px solid ${currentIndustry.border}`,
                          }}
                        >
                          {currentIndustry.roiBadge}
                        </span>
                      </div>
                      <p className="text-[14.5px] text-[#4B5563]">{currentIndustry.tagline}</p>
                    </div>

                    {/* Level 2: Example Conversation Sub-Tabs */}
                    <div className="flex items-center gap-2">
                      {[0, 1, 2].map((idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveExampleIdx(idx)}
                          className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer ${
                            activeExampleIdx === idx
                              ? "bg-[#050B1E] text-white"
                              : "bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]"
                          }`}
                        >
                          Example {idx + 1}
                        </button>
                      ))}
                    </div>

                    {/* Realistic Chat Bubble Exchange */}
                    <div className="rounded-2xl bg-[#F8FAFF] border border-[#DBEAFE] p-5 space-y-4">
                      <div className="flex items-center justify-between text-[11.5px] text-[#6B7280] pb-2.5 border-b border-[#E5E7EB]">
                        <span className="font-semibold text-[#111827] flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                          AI Bot — {currentIndustry.label} · Online
                        </span>
                        <span className="font-mono text-[#2563EB]">RAG Verified</span>
                      </div>

                      <div className="flex justify-end">
                        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#2563EB] text-white px-4 py-2.5 text-[13.5px] leading-relaxed">
                          {currentExample.user}
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white border border-[#E5E7EB] text-[#1F2937] px-4 py-3 text-[13.5px] leading-relaxed shadow-2xs">
                          {currentExample.bot}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: 6 Stacked Capabilities + Dynamic CTA */}
                  <div className="lg:col-span-6 flex flex-col justify-between h-full">
                    <div>
                      <div className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-4">
                        WHAT THE {currentIndustry.label.toUpperCase()} BOT HANDLES
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                        {currentIndustry.handles.map((h) => (
                          <div
                            key={h}
                            className="rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-3.5 flex items-start gap-2.5 text-[13.5px] text-[#1F2937]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-semibold shadow-[0_8px_22px_rgba(37,99,235,0.28)] transition-all"
                    >
                      <span>Build a {currentIndustry.label} Bot</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. RAG ARCHITECTURE PIPELINE (01 - 06 WITH TECH PILLS) */}
          <section className="relative bg-[#F8FAFF] border-y border-[#E5E7EB]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left Intro Column */}
                <div className="lg:col-span-5 lg:sticky lg:top-28">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-3">
                    HOW IT WORKS
                  </div>
                  <h2
                    className="text-[30px] sm:text-[40px] leading-[1.16] text-[#111827] mb-4"
                    style={{ color: "#111827" }}
                  >
                    RAG Architecture — Zero Hallucinations
                  </h2>
                  <p className="text-[15px] text-[#4B5563] leading-relaxed mb-6">
                    Instead of letting an LLM guess, Divanex grounds every answer in your verified
                    knowledge base and real-time backend APIs — protected by PostgreSQL Row-Level
                    Security and strict confidence gates.
                  </p>

                  <div className="space-y-3 mb-7">
                    {[
                      "Grounded answers only — strictly cited from your data",
                      "Sub-500ms hybrid vector + SQL retrieval",
                      "Automatic fallback to human agent below confidence threshold",
                    ].map((b) => (
                      <div key={b} className="flex items-start gap-2.5 text-[14px] text-[#1F2937]">
                        <ShieldCheck className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#050B1E] hover:bg-[#2563EB] text-white text-[14px] font-semibold transition-colors"
                  >
                    <span>See Architecture Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Right: 6 Numbered Pipeline Cards */}
                <div className="lg:col-span-7 space-y-4">
                  {RAG_STEPS.map((s) => (
                    <div
                      key={s.step}
                      className="rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#BFDBFE] p-5 sm:p-6 shadow-[0_4px_18px_rgba(15,23,42,0.03)] transition-all flex items-start gap-4 sm:gap-5"
                    >
                      <div
                        className="w-11 h-11 rounded-xl text-white font-mono text-[14px] font-semibold flex items-center justify-center shrink-0"
                        style={{ backgroundColor: s.color }}
                      >
                        {s.step}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3
                          className="text-[18px] text-[#111827] mb-1.5"
                          style={{ color: "#111827" }}
                        >
                          {s.title}
                        </h3>
                        <p className="text-[13.5px] text-[#4B5563] leading-relaxed mb-3.5">
                          {s.desc}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {s.pills.map((pill) => (
                            <span
                              key={pill}
                              className="px-2.5 py-0.5 rounded-md bg-[#F3F4F6] text-[#374151] text-[11.5px] font-medium"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 4. DEPLOYMENT CHANNELS EXPLORER */}
          <section className="relative bg-white">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
              <div className="text-center max-w-[760px] mx-auto mb-10">
                <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
                  DEPLOYMENT CHANNELS
                </div>
                <h2
                  className="text-[30px] sm:text-[40px] text-[#111827] mb-3"
                  style={{ color: "#111827" }}
                >
                  One Bot Brain, Every Channel Your Customers Use
                </h2>
              </div>

              <div className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2 mb-8 overflow-x-auto scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
                {CHANNELS.map((ch) => {
                  const Icon = ch.icon;
                  const active = ch.id === activeChannel;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveChannel(ch.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13.5px] font-medium border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? "bg-[#050B1E] border-[#050B1E] text-white"
                          : "bg-white border-[#E5E7EB] text-[#374151] hover:border-[#BFDBFE] hover:text-[#2563EB]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{ch.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* 3-Column Bento Spec Card */}
              <div className="rounded-[24px] border border-[#E5E7EB] bg-[#F8FAFF] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-4 bg-white rounded-2xl border border-[#E5E7EB] p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-4">
                      <currentChannel.icon className="w-6 h-6" />
                    </div>
                    <h3
                      className="text-[22px] text-[#111827] mb-1"
                      style={{ color: "#111827" }}
                    >
                      {currentChannel.title}
                    </h3>
                    <div className="text-[13px] font-medium text-[#2563EB] mb-5">
                      {currentChannel.reach}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-3">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
                        HOW WE EMBED
                      </div>
                      <div className="text-[12.5px] font-semibold text-[#111827] mt-1">
                        {currentChannel.embed}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#EFFBF4] border border-[#D1FAE5] p-3">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#059669]">
                        SETUP TIME
                      </div>
                      <div className="text-[12.5px] font-semibold text-[#047857] mt-1">
                        {currentChannel.setupTime}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E7EB] p-6">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-4">
                    CAPABILITIES ON {currentChannel.label.toUpperCase()}
                  </div>
                  <ul className="space-y-2.5">
                    {currentChannel.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#374151]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 bg-white rounded-2xl border border-[#E5E7EB] p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7280] mb-3">
                      BEST FOR
                    </div>
                    <p className="text-[13.5px] text-[#4B5563] leading-relaxed mb-6">
                      {currentChannel.bestFor}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13.5px] font-semibold transition-colors"
                  >
                    <span>Deploy on {currentChannel.label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 5. SMART ESCALATION TRIGGERS + BOT VS HUMAN TABLE */}
          <section className="relative bg-[#F8FAFF] border-y border-[#E5E7EB]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left: Smart Escalation Triggers */}
                <div className="lg:col-span-6">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
                    HUMAN HANDOFF
                  </div>
                  <h2
                    className="text-[28px] sm:text-[34px] text-[#111827] mb-6"
                    style={{ color: "#111827" }}
                  >
                    Smart Escalation — Knows When to Step Back
                  </h2>
                  <div className="space-y-3">
                    {ESCALATION_TRIGGERS.map((item) => (
                      <div
                        key={item.trigger}
                        className="rounded-xl bg-white border border-[#E5E7EB] p-4 flex items-start gap-3.5"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center shrink-0 mt-0.5">
                          <AlertTriangle className="w-4 h-4" />
                        </div>
                        <div className="text-[13.5px]">
                          <div className="font-semibold text-[#111827]">{item.trigger}</div>
                          <div className="text-[#4B5563] mt-0.5">→ {item.action}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Bot vs Human Table */}
                <div className="lg:col-span-6">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#059669] mb-2.5">
                    BOT VS HUMAN
                  </div>
                  <h2
                    className="text-[28px] sm:text-[34px] text-[#111827] mb-6"
                    style={{ color: "#111827" }}
                  >
                    What the Bot Handles vs Your Team
                  </h2>

                  <div className="overflow-x-auto rounded-2xl bg-white border border-[#E5E7EB] shadow-xs">
                  <div className="min-w-[440px]">
                    <div className="grid grid-cols-2 border-b border-[#E5E7EB] text-[13px] font-semibold">
                      <div className="p-4 bg-[#EFF6FF] text-[#1D4ED8] flex items-center gap-2">
                        <Bot className="w-4 h-4" /> AI Bot Handles
                      </div>
                      <div className="p-4 bg-[#EFFBF4] text-[#047857] flex items-center gap-2 border-l border-[#E5E7EB]">
                        <UserCheck className="w-4 h-4" /> Human Agent Handles
                      </div>
                    </div>
                    {BOT_VS_HUMAN.map(([botTask, humanTask]) => (
                      <div
                        key={botTask}
                        className="grid grid-cols-2 border-b last:border-b-0 border-[#F3F4F6] text-[13.5px]"
                      >
                        <div className="p-4 text-[#374151]">{botTask}</div>
                        <div className="p-4 text-[#374151] border-l border-[#F3F4F6]">
                          {humanTask}
                        </div>
                      </div>
                    ))}
                  </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. 10-DAY IMPLEMENTATION TIMELINE + SCOPE PACKAGES */}
          <section className="relative bg-white">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
              {/* 4-Step Timeline */}
              <div className="text-center max-w-[740px] mx-auto mb-12">
                <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
                  IMPLEMENTATION
                </div>
                <h2
                  className="text-[30px] sm:text-[40px] text-[#111827]"
                  style={{ color: "#111827" }}
                >
                  From Zero to Live in 10 Business Days
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
                {[
                  {
                    n: "01",
                    days: "DAY 1–2",
                    title: "Discovery & Data Audit",
                    pts: ["Map top 50 customer intents", "Collect PDFs, URLs & API docs", "Define escalation guardrails"],
                  },
                  {
                    n: "02",
                    days: "DAY 3–5",
                    title: "RAG Knowledge Base",
                    pts: ["Chunking & pgvector indexing", "Prompt & citation tuning", "48h working prototype review"],
                  },
                  {
                    n: "03",
                    days: "DAY 5–8",
                    title: "API & Channel Integration",
                    pts: ["WhatsApp, Web & CRM hooks", "Live order/booking tool calls", "Human handoff routing"],
                  },
                  {
                    n: "04",
                    days: "DAY 8–10",
                    title: "QA, Evals & Go-Live",
                    pts: ["Red-team hallucination tests", "Latency & load benchmarks", "Production launch & handover"],
                  },
                ].map((step) => (
                  <div
                    key={step.n}
                    className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-9 h-9 rounded-full bg-[#2563EB] text-white font-mono text-[13px] font-semibold flex items-center justify-center">
                        {step.n}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                        {step.days}
                      </span>
                    </div>
                    <h3
                      className="text-[18px] text-[#111827] mb-3"
                      style={{ color: "#111827" }}
                    >
                      {step.title}
                    </h3>
                    <ul className="space-y-2 text-[13px] text-[#4B5563]">
                      {step.pts.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#10B981] mt-1 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* 3 Scope Packages */}
              <div className="text-center max-w-[740px] mx-auto mb-12">
                <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
                  PACKAGES
                </div>
                <h2
                  className="text-[30px] sm:text-[40px] text-[#111827]"
                  style={{ color: "#111827" }}
                >
                  Choose Your AI Chatbot Tier
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {PACKAGES.map((pkg) => (
                  <div
                    key={pkg.name}
                    className={`rounded-[22px] p-7 flex flex-col justify-between border ${
                      pkg.featured
                        ? "border-2 border-[#2563EB] bg-[#F8FAFF] shadow-[0_18px_48px_rgba(37,99,235,0.12)]"
                        : "border-[#E5E7EB] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.04)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className="text-[12px] font-semibold uppercase tracking-[0.16em]"
                          style={{ color: pkg.accent }}
                        >
                          {pkg.name}
                        </span>
                        {pkg.badge && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#2563EB] text-white text-[10.5px] font-semibold">
                            {pkg.badge}
                          </span>
                        )}
                      </div>

                      <div className="text-[18px] font-semibold text-[#111827] mb-1">
                        {pkg.channels}
                      </div>
                      <div className="text-[13px] font-medium text-[#059669] mb-4">
                        {pkg.timeline}
                      </div>
                      <p className="text-[13px] text-[#6B7280] pb-5 mb-5 border-b border-[#E5E7EB]">
                        Best for: {pkg.ideal}
                      </p>

                      <ul className="space-y-2.5 mb-5">
                        {pkg.included.map((inc) => (
                          <li
                            key={inc}
                            className="flex items-start gap-2.5 text-[13.5px] text-[#1F2937]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>

                      {pkg.notIncluded.length > 0 && (
                        <ul className="space-y-2 mb-6 pt-4 border-t border-[#F3F4F6]">
                          {pkg.notIncluded.map((ni) => (
                            <li
                              key={ni}
                              className="flex items-start gap-2.5 text-[13px] text-[#9CA3AF]"
                            >
                              <XCircle className="w-4 h-4 text-[#D1D5DB] mt-0.5 shrink-0" />
                              <span>{ni}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <Link
                      href="/contact"
                      className={`w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-[14px] font-semibold transition-all ${
                        pkg.featured
                          ? "bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
                          : pkg.name === "ENTERPRISE AI SUITE"
                          ? "bg-[#F97316] hover:bg-[#EA580C] text-white"
                          : "bg-[#050B1E] hover:bg-[#2563EB] text-white"
                      }`}
                    >
                      <span>Get Started — {pkg.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. 48-HOUR FREE PROTOTYPE CONVERSION BANNER */}
          <section className="relative bg-white pb-16">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
              <div
                className="rounded-[24px] p-8 sm:p-12 text-white relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8"
                style={{
                  background:
                    "linear-gradient(125deg, #050B1E 0%, #102154 55%, #1D4ED8 100%)",
                }}
              >
                <div className="max-w-[680px] relative z-10">
                  <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#93C5FD] mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-[#34D399]" />
                    FREE 48-HOUR PROTOTYPE
                  </div>
                  <h2
                    className="text-[28px] sm:text-[38px] leading-[1.16] text-white mb-3"
                    style={{ color: "#FFFFFF" }}
                  >
                    See Your AI Chatbot{" "}
                    <span className="text-[#93C5FD]">Before You Buy It</span>
                  </h2>
                  <p className="text-[15px] text-[#CBD5E1] leading-relaxed">
                    Share your website or FAQ documents — we’ll build a private working RAG
                    prototype on your real business data in 48 hours so your team can test it live.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 relative z-10">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-[14.5px] font-semibold shadow-lg transition-all"
                  >
                    <span>Request Free Prototype</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/live-demo"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/25 text-white text-[14px] font-medium transition-all"
                  >
                    <Layers className="w-4 h-4" />
                    <span>Explore All Live Demos</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 8. FAQS ACCORDION */}
          <section className="relative bg-[#F8FAFF] border-t border-[#E5E7EB]">
            <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
              <div className="text-center mb-12">
                <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-2.5">
                  FAQS
                </div>
                <h2
                  className="text-[30px] sm:text-[38px] text-[#111827]"
                  style={{ color: "#111827" }}
                >
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3">
                {CHATBOT_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className={`rounded-2xl border transition-colors ${
                        isOpen
                          ? "border-[#BFDBFE] bg-white"
                          : "border-[#E5E7EB] bg-white/80 hover:border-[#D1D5DB]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                      >
                        <span className="text-[15.5px] font-medium text-[#111827]">{faq.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#2563EB]" : "text-[#6B7280]"
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-[14.5px] text-[#4B5563] leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
