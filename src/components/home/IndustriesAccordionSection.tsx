"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const INDUSTRIES = [
  {
    id: "healthcare",
    title: "Hospital & Healthcare HMIS",
    description:
      "ABDM & HIPAA-ready software for hospitals, clinic chains, and diagnostic labs—covering OPD, IPD, EHR/EMR, DICOM imaging, pharmacy stock, and patient mobile apps.",
    href: "/services/hospital-healthcare-management",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "erp-supply-chain",
    title: "Manufacturing & Supply Chain ERP",
    description:
      "Custom modular ERPs with zero per-seat licence fees: multi-location barcode/RFID inventory, GST/VAT accounting, MRP-II work orders, and automated payroll.",
    href: "/services/enterprise-erp-systems",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "fintech",
    title: "Fintech & Digital Banking",
    description:
      "Double-entry reconciliation ledgers, digital wallets, escrow accounts, automated KYC/AML with OCR, and multi-gateway switches (Stripe, UPI, Razorpay).",
    href: "/services/fintech-banking-solutions",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "proptech-saas",
    title: "SaaS, PropTech & Coliving OS",
    description:
      "Multi-tenant cloud platforms like Our PG and SM Supermoda—combining Razorpay AutoPay billing, visual occupancy matrices, and 3D WebGL property showcases.",
    href: "/services/saas-development",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "mobility-marketplaces",
    title: "Mobility, EV & Marketplaces",
    description:
      "Hyperlocal delivery dispatch (Fynito), OCPP 2.0.1 EV charging networks (Evtor), and multi-vendor B2B/B2C marketplaces with automated escrow payouts.",
    href: "/services/ecommerce-marketplace-platforms",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function IndustriesAccordionSection() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);

  return (
    <section id="industries" className="relative bg-white overflow-hidden scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="text-center max-w-[740px] mx-auto mb-12 sm:mb-14">
          <div className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] mb-3">
            INDUSTRIES WE ENGINEER FOR
          </div>
          <h2
            className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.18] tracking-[-0.02em] font-semibold text-[#111827] mb-3.5"
            style={{ color: "#111827" }}
          >
            Domain Expertise That Delivers
          </h2>
          <p className="text-[15.5px] sm:text-[16.5px] text-[#4B5563]">
            Deep vertical engineering across healthcare, enterprise ERP, fintech, PropTech SaaS, and
            connected mobility.
          </p>
        </div>

        <div className="hidden lg:flex gap-3.5 h-[440px]">
          {INDUSTRIES.map((ind) => {
            const isActive = ind.id === activeId;
            return (
              <div
                key={ind.id}
                onMouseEnter={() => setActiveId(ind.id)}
                onClick={() => setActiveId(ind.id)}
                className={`relative rounded-[20px] overflow-hidden cursor-pointer transition-all duration-500 ease-out ${
                  isActive ? "flex-[3.4]" : "flex-[0.85]"
                }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                  style={{
                    backgroundImage: `url('${ind.image}')`,
                    transform: isActive ? "scale(1.03)" : "scale(1)",
                  }}
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: isActive
                      ? "linear-gradient(180deg, rgba(5,11,30,0.22) 0%, rgba(5,11,30,0.88) 100%)"
                      : "linear-gradient(180deg, rgba(5,11,30,0.55) 0%, rgba(5,11,30,0.88) 100%)",
                  }}
                />

                {isActive ? (
                  <div className="relative z-10 h-full flex flex-col justify-end p-8 text-white">
                    <div className="w-10 h-1 rounded-full bg-[#2563EB] mb-4" />
                    <h3
                      className="text-[28px] font-semibold text-white mb-2.5"
                      style={{ color: "#FFFFFF" }}
                    >
                      {ind.title}
                    </h3>
                    <p className="text-[14.5px] text-[#E2E8F0] leading-relaxed max-w-[480px] mb-5">
                      {ind.description}
                    </p>
                    <Link
                      href={ind.href}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#60A5FA] hover:text-white transition-colors w-fit"
                    >
                      <span>Explore Industry Solution</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <div className="relative z-10 h-full flex items-end justify-center pb-8 px-2">
                    <span
                      className="text-[17px] font-semibold text-white tracking-wide whitespace-nowrap"
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                      }}
                    >
                      {ind.title}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
          {INDUSTRIES.map((ind) => (
            <Link
              key={ind.id}
              href={ind.href}
              className="relative h-[240px] rounded-[18px] overflow-hidden flex flex-col justify-end p-6 text-white"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${ind.image}')` }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(5,11,30,0.3) 0%, rgba(5,11,30,0.9) 100%)",
                }}
              />
              <div className="relative z-10">
                <h3
                  className="text-[20px] font-semibold text-white mb-1.5"
                  style={{ color: "#FFFFFF" }}
                >
                  {ind.title}
                </h3>
                <p className="text-[13px] text-[#CBD5E1] line-clamp-2">{ind.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
