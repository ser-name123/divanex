import type { Metadata } from "next";
import { breadcrumbSchema, buildPageMetadata, faqSchema, jsonLdScript } from "@/lib/seo";
import { getSiteSettings } from "@/lib/siteSettingsStore";
import AiChatbotClient from "./AiChatbotClient";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/services/ai-chatbot",
    title: "AI Chatbot & Conversational AI Development",
    description:
      "Production-grade RAG AI chatbots trained on your live business data — deployed across Website, WhatsApp Business Cloud API, Instagram, and Mobile Apps. Automate 80% of queries with <500ms latency and seamless human handoff.",
    keywords: [
      "AI Chatbot Development Company",
      "WhatsApp Business Cloud API Chatbot",
      "RAG AI Chatbot Development",
      "Custom Conversational AI Agents",
      "Enterprise AI Support Bot",
      "Healthcare & E-Commerce AI Chatbot",
      "Divanex AI Chatbot",
    ],
  });
}

const CHATBOT_FAQ_SCHEMA = [
  {
    question: "How is a Divanex RAG AI Chatbot different from rule-based bots?",
    answer:
      "Our RAG AI chatbots understand natural intent across 90+ languages, retrieve verified answers from your PDFs and live APIs, execute real actions like order exchanges and slot bookings, and escalate seamlessly to human agents.",
  },
  {
    question: "How do you prevent AI hallucinations?",
    answer:
      "Every reply passes through strict retrieval grounding and confidence thresholds. If your knowledge base or live API does not contain the answer, the bot never guesses — it clarifies or escalates to your team with a summary.",
  },
  {
    question: "Do we own the source code, prompts, and conversation data?",
    answer:
      "100%. Divanex deploys directly into your cloud account with Day-1 full source code and IP transfer, zero per-resolution SaaS markups, and zero vendor lock-in.",
  },
  {
    question: "How does the Free 48-Hour Prototype work?",
    answer:
      "Share your website URL or 5–10 FAQ/product PDFs. Within 48 working hours, our engineers spin up a private working RAG prototype trained on your real content so you can test accuracy before committing.",
  },
];

export default async function AiChatbotPage() {
  const settings = await getSiteSettings();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Chatbot & Conversational AI Development",
    serviceType: "AI Chatbot Development",
    description:
      "Custom RAG-powered AI chatbots for Website, WhatsApp Business Cloud API, Instagram DM, and Mobile Apps with live ERP/CRM tool execution and smart human handoff.",
    url: `${settings.siteUrl}/services/ai-chatbot`,
    provider: {
      "@type": "Organization",
      "@id": `${settings.siteUrl}/#organization`,
      name: settings.siteName,
      url: settings.siteUrl,
    },
    areaServed: ["India", "United States", "United Kingdom", "United Arab Emirates", "Hong Kong", "Canada", "Global"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI Chatbot Development Packages",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Starter Bot (1 Channel — Website or WhatsApp)",
            description: "Custom RAG knowledge base, lead capture, and confidence guardrails live in 5–7 business days.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Growth Bot (3 Channels — Web + WhatsApp + Instagram/App)",
            description: "Omnichannel RAG brain, live CRM & ERP API actions, sentiment escalation, and multilingual support live in 2–3 weeks.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Enterprise AI Suite (Unlimited Channels + Voice & Copilots)",
            description: "Multi-model routing, PostgreSQL RLS, HIPAA/ABDM/SOC 2 audit logging, and 99.9% SLA live in 4–6 weeks.",
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            serviceSchema,
            breadcrumbSchema(settings, [
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: "AI Chatbot Development", path: "/services/ai-chatbot" },
            ]),
            faqSchema(CHATBOT_FAQ_SCHEMA)
          ),
        }}
      />
      <AiChatbotClient />
    </>
  );
}
