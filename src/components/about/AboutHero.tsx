"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Award, Clock, Globe, ArrowRight } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

interface PartnerLogo {
  name: string;
  src: string;
  alt: string;
}

export const AboutHero: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  const partnerLogos: PartnerLogo[] = [
    { name: "Absolute Reports", src: "/clients/absolute-reports.webp", alt: "Absolute Reports Market Research" },
    { name: "Serimag", src: "/clients/Serimag.webp", alt: "Serimag AI Document Intelligence" },
    { name: "Infobip", src: "/clients/infobip.webp", alt: "Infobip Omnichannel Platform Partner" },
    { name: "ElitBuzz", src: "/clients/ElitBuzz.webp", alt: "ElitBuzz Digital Communications" },
    { name: "AllGoVision", src: "/clients/allgovision-transparent.png", alt: "AllGoVision Video Analytics AI" },
    { name: "BASIS", src: "/clients/basis-transparent.png", alt: "BASIS Trade Member" },
    { name: "CMC Telecom", src: "/clients/cmc-logo.png", alt: "CMC Telecom Global Network Partner" },
    { name: "Techshino", src: "/clients/techshino-transparent.png", alt: "Techshino AI Vision" },
  ];

  const highlights = [
    { icon: Clock, label: "15+ Years Service", sub: "Established in 2011" },
    { icon: ShieldCheck, label: "BTRC Licensed", sub: "Statutory Call Center" },
    { icon: Award, label: "BASIS & BACCO", sub: "Apex Industry Members" },
    { icon: Globe, label: "Global Delivery", sub: "Dhaka • Canada • Denmark" },
  ];

  return (
    <section className="relative w-full pt-28 sm:pt-36 pb-16 sm:pb-24 bg-[#faf9f5] text-slate-900 overflow-hidden border-b border-[#e8e7e1]">
      {/* Background Architectural Subtle Pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#091e300d_1px,transparent_1px)] [background-size:24px_24px] opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 -right-40 w-96 h-96 bg-cyan-400/10 rounded-full blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Status Pill */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-900 text-xs font-semibold tracking-wide shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_6px_rgba(6,182,212,0.5)]" />
            <span>About Net Bangla Limited</span>
          </div>
          <span className="text-slate-400 text-xs hidden sm:inline">•</span>
          <span className="text-slate-500 text-xs font-medium tracking-normal hidden sm:inline">
            Enterprise BPO &amp; Sovereign Technology Engineering
          </span>
        </div>

        {/* Monumental Headline */}
        <div className="max-w-4xl mx-auto text-center mb-8">
          <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-[-0.03em] leading-[1.12] sm:leading-[1.1] mb-6 text-balance">
            Empowering Global Enterprises with{" "}
            <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-700 bg-clip-text text-transparent">
              Precision Outsourcing
            </span>{" "}
            &amp; Technology
          </h1>

          {/* Authentic Lead Narrative from Company Profile */}
          <p className="font-sans text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl mx-auto font-normal text-pretty">
            Net Bangla Limited, Bangladesh, provides premier business process outsourcing and advanced technology engineering to international and domestic markets. We deliver high-precision Contact Center operations, Finance &amp; Accounting BPO, Telemarketing, Digital Marketing, Data Analytics, and IT-Enabled Services (ITES).
          </p>
          <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl mx-auto mt-4 font-normal text-pretty">
            We generate transformative results by modernizing business processes and ensuring service excellence across diverse sectors including Government, NGO, Banking &amp; Finance, Telecom, Education, Healthcare, Pharmaceuticals, FMCG, Tourism, E-commerce, and Law Enforcement.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={(e) => openEnquiry("Enterprise Partnership Enquiry", e.currentTarget)}
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <span>Schedule Strategic Consultation</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
            <a
              href="/documents/Business-Profile_Net-Bangla-Limited_2025_GENERAL.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 hover:text-slate-950 border border-slate-300 text-sm font-semibold tracking-wide transition-all duration-200 shadow-2xs"
            >
              <span>Download Business Profile (PDF)</span>
            </a>
          </div>
        </div>

        {/* 4 Quick Institutional Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto mt-12 pt-8 border-t border-slate-200/80">
          {highlights.map((h, idx) => {
            const Icon = h.icon;
            return (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200/90 hover:border-cyan-400 shadow-2xs hover:shadow-sm transition-all flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-cyan-50 border border-cyan-200 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-cyan-600" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">{h.label}</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 leading-tight mt-0.5">{h.sub}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ecosystem Partner Logo Strip */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="text-center mb-4">
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-slate-500">
              Technology Partners &amp; Affiliated Ecosystem
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
            {partnerLogos.map((p, idx) => (
              <div
                key={idx}
                className="group relative h-16 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-cyan-400 p-2.5 flex items-center justify-center transition-all duration-200 shadow-2xs hover:shadow-sm hover:-translate-y-0.5"
                title={p.name}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="120px"
                    className="object-contain transition-all duration-200 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
