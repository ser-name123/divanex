"use client";

const DIFFERENCE_CARDS = [
  {
    kicker: "DAY-1 RIGHTS",
    title: "100% Source-Code & IP Ownership",
    subtitle: "You Own the Product. Not Us.",
    description:
      "From the first milestone, your Git repository, cloud accounts, database models, and design files belong 100% to your company—no hostage code, no exit fees, and zero vendor lock-in.",
  },
  {
    kicker: "10+ YEARS EXP",
    title: "Senior Engineering Team",
    subtitle: "Direct Slack Access • No Junior Handoffs",
    description:
      "Seasoned architects and full-stack leads (7–10+ years experience) write your code and communicate directly in your Slack/Teams channel—zero middleman overhead.",
  },
  {
    kicker: "WEEKLY DEMOS",
    title: "14-Day Sprints & Staging URLs",
    subtitle: "Predictable Milestones & Fixed Pricing",
    description:
      "Every fortnight you get a clickable staging build and walkthrough video behind fixed milestone pricing—so you verify progress continuously with zero billing surprises.",
  },
  {
    kicker: "96% RETURN RATE",
    title: "30-Day Free Post-Launch Hypercare",
    subtitle: "SOC 2, ISO 27001 & HIPAA-Ready",
    description:
      "OWASP Top 10 & PostgreSQL RLS security by default, backed by 30 days of free post-launch bug fixes, 24/7 uptime escalations, and a 96% client return rate.",
  },
];

export default function EngineeringDifferenceSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #EFF6FF 0%, #F5F9FF 45%, #FFFFFF 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.14) 0%, rgba(16,185,129,0.06) 55%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="text-center max-w-[760px] mx-auto mb-12 sm:mb-14">
          <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-3">
            WHY GROWING BUSINESSES CHOOSE DIVANEX
          </div>
          <h2
            className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] font-semibold text-[#111827] mb-3.5"
            style={{ color: "#111827" }}
          >
            The Divanex Engineering Difference
          </h2>
          <p className="text-[15.5px] sm:text-[16.5px] text-[#4B5563]">
            Built around how your business actually operates—with clean code, clear milestones, and
            full ownership.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {DIFFERENCE_CARDS.map((card) => (
            <div
              key={card.title}
              className="group bg-white rounded-[18px] border border-[#E5E7EB] p-6 sm:p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)] hover:shadow-[0_16px_40px_rgba(37,99,235,0.10)] hover:border-[#BFDBFE] transition-all duration-200 flex flex-col"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-3">
                {card.kicker}
              </div>
              <h3
                className="text-[20px] leading-[1.25] font-semibold text-[#111827] mb-1.5"
                style={{ color: "#111827" }}
              >
                {card.title}
              </h3>
              <div className="text-[13.5px] font-medium text-[#6B7280]">
                {card.subtitle}
              </div>
              <div className="my-4 h-px bg-[#E5E7EB] group-hover:bg-[#DBEAFE] transition-colors" />
              <p className="text-[14px] leading-[1.65] text-[#4B5563] flex-1">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
