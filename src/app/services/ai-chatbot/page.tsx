import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import AiChatbotClient from "./AiChatbotClient";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/services/ai-chatbot",
    title: "AI Chatbot & Conversational AI Development",
    description:
      "Production-grade RAG AI chatbots trained on your data — deployed across Website, WhatsApp, Instagram, and Mobile Apps. Automate 80% of queries with <500ms latency and seamless human handoff.",
  });
}

export default function AiChatbotPage() {
  return <AiChatbotClient />;
}
