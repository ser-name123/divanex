"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroContinuumSection from "@/components/home/HeroContinuumSection";
import StandardsMarqueeSection from "@/components/home/StandardsMarqueeSection";
import EngineeringDifferenceSection from "@/components/home/EngineeringDifferenceSection";
import LifecycleServicesSection from "@/components/home/LifecycleServicesSection";
import OutcomesBentoSection from "@/components/home/OutcomesBentoSection";
import SuccessStoriesCarouselSection from "@/components/home/SuccessStoriesCarouselSection";
import ProofOfImpactSection from "@/components/home/ProofOfImpactSection";
import IndustriesAccordionSection from "@/components/home/IndustriesAccordionSection";
import EngagementPathwaysSection from "@/components/home/EngagementPathwaysSection";
import SignatureAiSolutionsSection from "@/components/home/SignatureAiSolutionsSection";
import LatestThinkingSection from "@/components/home/LatestThinkingSection";
import GetInTouchSection from "@/components/home/GetInTouchSection";
import type { TestimonialItem } from "@/data/testimonials";
import type { PortfolioProject } from "@/data/portfolio";
import type { TechItem } from "@/data/techStack";
import type { ServiceItem } from "@/data/services";
import type { BlogPost } from "@/data/blogData";

export default function HomePageClient({
  testimonials,
  projects: _projects,
  caseStudySlugs: _caseStudySlugs,
  tech: _tech,
  services: _services,
  posts,
}: {
  testimonials?: TestimonialItem[];
  projects?: PortfolioProject[];
  caseStudySlugs?: string[];
  tech?: TechItem[];
  services?: ServiceItem[];
  posts?: BlogPost[];
}) {
  return (
    <div className="relative min-h-screen bg-white text-[#111827] selection:bg-[#2563EB] selection:text-white overflow-x-hidden">
      {/* Sticky NineHertz-Style Navigation Header */}
      <Navbar />

      <main>
        <div>
          {/* 1. Dual-Tone Hero + Official Guarantees Cutout + Divanex Core */}
          <HeroContinuumSection />

          {/* 1.5. Global Engineering Standards Marquee */}
          <StandardsMarqueeSection />

          {/* 2. Divanex Engineering Difference (4-Col Light Pastel Grid) */}
          <EngineeringDifferenceSection />

          {/* 3. Build. Operate. Automate. (3-Col Pastel Lifecycle Cards + Accordions) */}
          <LifecycleServicesSection />

          {/* 4. What Divanex Helps You Build & Solve (Dark Navy 3x2 Glassmorphic Bento) */}
          <OutcomesBentoSection />

          {/* 4.5. Client Success Stories Carousel with Circular Outcome Rings */}
          <SuccessStoriesCarouselSection />

          {/* 5. Proof of Impact (Bento Stats + Ratings + Interactive Testimonials) */}
          <ProofOfImpactSection testimonials={testimonials} />

          {/* 6. Domain Expertise That Delivers (Horizontal Expanding Industries Accordion) */}
          <IndustriesAccordionSection />

          {/* 7. How Companies Work with Divanex (2-Col Pastel-Framed Comparison Cards) */}
          <EngagementPathwaysSection />

          {/* 8. Signature AI Solutions (Asymmetric 3-Col + 1/3-2/3 Bento Grid) */}
          <SignatureAiSolutionsSection />

          {/* 9. Latest Thinking (3-Col Blog Insights Grid + View All CTA) */}
          <LatestThinkingSection posts={posts} />

          {/* 10. Pre-Footer Get in Touch (Royal Blue Card + Awards + Orange CTA Form) */}
          <GetInTouchSection />
        </div>
      </main>

      {/* 11. NineHertz-Style Footer (4-Col Links + Dark Midnight Navy Offices Card + Legal Bar) */}
      <Footer />
    </div>
  );
}
