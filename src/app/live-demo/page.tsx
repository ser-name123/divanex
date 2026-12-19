import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import LiveDemoClient from "./LiveDemoClient";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/live-demo",
    title: "Live Demo Showcase — Ready-to-Launch Digital Products",
    description:
      "Explore Divanex's production-ready, white-label digital products across Food Delivery, Hospital HMIS, Enterprise ERP, AI WhatsApp CRM, EV Charging, Fintech & SaaS — delivered with 100% source code ownership.",
  });
}

export default function LiveDemoPage() {
  return <LiveDemoClient />;
}
