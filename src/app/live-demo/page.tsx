import type { Metadata } from "next";
import { breadcrumbSchema, buildPageMetadata, faqSchema, jsonLdScript } from "@/lib/seo";
import { getSiteSettings } from "@/lib/siteSettingsStore";
import { LIVE_DEMOS } from "@/data/liveDemos";
import LiveDemoClient from "./LiveDemoClient";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/live-demo",
    title: "Live Demo Showcase — Ready-to-Launch Digital Products",
    description:
      "Explore Divanex's 15+ production-ready, white-label software products across Food Delivery, Hospital HMIS, Enterprise ERP, AI WhatsApp CRM, EV Charging, Fintech & SaaS — delivered with Day-1 100% source code ownership.",
    keywords: [
      "Live Demo Software",
      "White-Label SaaS Solutions",
      "Ready-to-Launch Mobile Apps",
      "Food Delivery App Demo",
      "Hospital HMIS Software Demo",
      "EV Charging OCPP Software Demo",
      "Custom ERP Live Demo",
      "Divanex Live Demo",
    ],
  });
}

const LIVE_DEMO_FAQ_SCHEMA = [
  {
    question: "What are Divanex Ready-to-Launch Solutions?",
    answer:
      "They are production-hardened software platforms already architected across Food Delivery, Hospital HMIS, Coliving SaaS, EV Charging, Enterprise ERP, and AI CRM that we white-label, customize, and deploy under your brand in days.",
  },
  {
    question: "Do we get 100% source code and IP ownership?",
    answer:
      "Yes — every ready-to-launch solution from Divanex includes Day-1 100% source code transfer, your own GitHub repository, your own AWS/GCP deployment, and zero recurring per-seat licence fees.",
  },
  {
    question: "How quickly can we go live?",
    answer:
      "Standard white-label deployments with your branding, payment gateways, and domain launch in 7–14 days. Projects with deep custom workflows launch in 2–4 weeks.",
  },
  {
    question: "What post-launch support and maintenance is included?",
    answer:
      "Every deployment includes handover documentation, team training, 30 days of free post-launch bug-fix hypercare, and optional ongoing SLA support.",
  },
];

export default async function LiveDemoPage() {
  const settings = await getSiteSettings();

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Divanex Ready-to-Launch White-Label Software Demos",
    description:
      "Catalog of production-ready white-label web, mobile, SaaS, ERP, HMIS, and AI software suites by Divanex Technologies.",
    numberOfItems: LIVE_DEMOS.length,
    itemListElement: LIVE_DEMOS.map((demo, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "SoftwareApplication",
        name: demo.title,
        applicationCategory: demo.category,
        operatingSystem: demo.platform,
        description: demo.description,
        url: `${settings.siteUrl}/live-demo#${demo.slug}`,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            itemListSchema,
            breadcrumbSchema(settings, [
              { name: "Home", path: "/" },
              { name: "Live Demo Showcase", path: "/live-demo" },
            ]),
            faqSchema(LIVE_DEMO_FAQ_SCHEMA)
          ),
        }}
      />
      <LiveDemoClient />
    </>
  );
}
