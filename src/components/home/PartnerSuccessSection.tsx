"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Phone,
  CheckCircle2,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

const PARTNERSHIP_PILLARS = [
  {
    title: "Beacon of Reliability",
    desc: "Zero downtime & unwavering SLA accountability for mission-critical continuity.",
    metric: "99.9% Telephony SLA",
  },
  {
    title: "Continuous Innovation",
    desc: "Adaptive speech analytics, intelligent IVR, and automated omnichannel workflows.",
    metric: "AI-Powered Velocity",
  },
  {
    title: "Institutional Excellence",
    desc: "Bank-grade data confidentiality, Zero-Trust compliance, and rigorous QA frameworks.",
    metric: "ISO 9001 & 27001",
  },
] as const;

export const PartnerSuccessSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="partner-for-success"
      className="py-16 sm:py-24 lg:py-28 bg-[#faf9f5] border-b border-[#e8e7e1] relative overflow-hidden"
      aria-label="Choose Net Bangla Limited - Your Partner for Success"
    >
      <div className="site-wrap">
        {/* Luxury Architectural Framed Container */}
        <div className="relative rounded-[32px] sm:rounded-[44px] bg-gradient-to-b from-white via-slate-50/70 to-white border border-[#e2e0d8] shadow-[0_20px_60px_rgba(15,23,42,0.06),0_2px_10px_rgba(0,0,0,0.02)] p-6 sm:p-10 lg:p-14 overflow-hidden">
          {/* Subtle Background Architectural Grid Pattern */}
          <div
            className="absolute inset-0 bg-[radial-gradient(#091e300d_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column (7 Cols): Editorial Strategic Narrative & Verbatim Content */}
            <div className="lg:col-span-7">
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-950 font-sans text-xs tracking-wider font-semibold mb-6">
                <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
                <span>Strategic Alliance &bull; Long-Term Success</span>
              </div>

              {/* Crisp High-Contrast Headline */}
              <h2 className="font-sans text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.12] font-bold text-slate-950 tracking-[-0.03em] mb-5 text-balance">
                Choose Net Bangla Limited{" "}
                <span className="text-cyan-700">
                  — Your Proven Partner for Success
                </span>
              </h2>

              {/* Grounded Institutional Narrative */}
              <p className="font-sans text-[15.5px] sm:text-[17px] leading-[1.7] text-slate-700 font-normal mb-8 max-w-2xl text-balance">
                For over 15 years, Net Bangla Limited has engineered high-availability contact center infrastructure and business process outsourcing for regulated enterprises. Backed by full BTRC licensing, BACCO/BASIS apex membership, and dual ISO 9001 &amp; 27001 governance, we deliver guaranteed SLAs, dedicated talent pods, and 24/7/365 operational continuity.
              </p>

              {/* 3 Core Value Dimensions: Precision Institutional Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
                {PARTNERSHIP_PILLARS.map((pillar) => {
                  return (
                    <div
                      key={pillar.title}
                      className="group relative p-4.5 sm:p-5 rounded-2xl bg-white hover:bg-slate-50/50 border border-[#e2e0d8] hover:border-cyan-400/70 shadow-2xs hover:shadow-[0_16px_36px_rgba(8,145,178,0.1),0_4px_12px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 transition-[transform,box-shadow,border-color,background-color] duration-300 flex flex-col justify-between overflow-hidden cursor-default"
                    >
                      {/* Top Illuminated Accent Beam */}
                      <div
                        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        aria-hidden="true"
                      />

                      <div>
                        {/* Top: Clean Micro-Badge (No square icon box) */}
                        <div className="mb-3.5">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 group-hover:bg-cyan-50 border border-slate-200/80 group-hover:border-cyan-200 text-slate-700 group-hover:text-cyan-900 transition-[background-color,border-color,color] duration-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" aria-hidden="true" />
                            {pillar.metric}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-sans text-sm sm:text-[14.5px] font-bold text-slate-950 mb-1.5 leading-snug group-hover:text-cyan-950 transition-colors">
                          {pillar.title}
                        </h3>

                        {/* Description */}
                        <p className="font-sans text-xs text-slate-600 leading-[1.65] m-0">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* High-Contrast Conversion Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                {/* Primary CTA: Executive Obsidian Glass Button with Sheen Beam */}
                <button
                  type="button"
                  onClick={(e) => openEnquiry("Strategic partnership consultation", e.currentTarget)}
                  aria-haspopup="dialog"
                  className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-slate-950 hover:bg-slate-900 text-white font-sans text-sm font-semibold tracking-wide border border-slate-800 hover:border-cyan-400/50 shadow-[0_4px_16px_rgba(15,23,42,0.25)] hover:shadow-[0_8px_25px_rgba(8,145,178,0.3),0_2px_8px_rgba(0,0,0,0.15)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer whitespace-nowrap"
                >
                  {/* Slanted Internal Luminous Sheen Beam */}
                  <div
                    className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-[250%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                    aria-hidden="true"
                  />
                  <span className="relative z-10">Schedule a Meeting with Us</span>
                  <ArrowUpRight className="relative z-10 w-4 h-4 text-cyan-300 group-hover/btn:text-cyan-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200 shrink-0" aria-hidden="true" />
                </button>

                {/* Secondary CTA: Direct Phone Hotline Capsule */}
                <a
                  href="tel:+8801970711632"
                  className="group/tel inline-flex items-center justify-center gap-3 px-5 py-3 rounded-full bg-white hover:bg-cyan-50/70 border border-slate-200 hover:border-cyan-300 shadow-2xs hover:shadow-xs active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer"
                  aria-label="Direct line: +88 01970 711632"
                >
                  <div className="w-8 h-8 rounded-full bg-cyan-100/90 group-hover/tel:bg-cyan-600 text-cyan-800 group-hover/tel:text-white flex items-center justify-center shrink-0 transition-colors duration-200 shadow-2xs">
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <div className="text-left">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500 font-semibold leading-tight">
                      Call Anytime 24/7
                    </span>
                    <span className="block font-mono text-sm font-bold text-slate-900 group-hover/tel:text-cyan-950 transition-colors whitespace-nowrap leading-tight">
                      +88 01970 711632
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column (5 Cols): Editorial Layered Photography Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[480px] lg:max-w-none">
                {/* Primary Photo: Executive Advisory Meeting */}
                <div className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden border border-[#e2e0d8] hover:border-cyan-400/50 shadow-[0_16px_45px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_55px_rgba(15,23,42,0.14),0_6px_20px_rgba(6,182,212,0.1)] hover:-translate-y-1 bg-slate-900 aspect-[4/3] group transition-[transform,box-shadow,border-color] duration-300">
                  <Image
                    src="/partner-success/executive-advisory-meeting.jpg"
                    alt="Net Bangla Executive Strategic Advisory Meeting"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 480px, 42vw"
                    className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out filter brightness-[0.92] contrast-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent pointer-events-none" />

                  {/* Clean Single Badge Top Left */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/20 group-hover:border-cyan-400/40 text-white text-xs font-semibold shadow-md transition-colors duration-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                      <span>Executive Advisory &bull; Strategy</span>
                    </span>
                  </div>
                </div>

                {/* Overlapping Secondary Photo: Digital Strategy Review */}
                <div className="relative -mt-16 sm:-mt-22 ml-auto w-[84%] sm:w-[80%] rounded-[24px] sm:rounded-[28px] overflow-hidden border-4 border-white hover:border-cyan-100 shadow-[0_20px_50px_rgba(15,23,42,0.16)] hover:shadow-[0_26px_60px_rgba(15,23,42,0.22)] hover:-translate-y-1 bg-slate-900 aspect-[16/10] z-20 group transition-[transform,box-shadow,border-color] duration-300">
                  <Image
                    src="/partner-success/digital-consulting-tablet.jpg"
                    alt="Net Bangla Digital Operations Review"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 400px, 35vw"
                    className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out filter brightness-[0.95] contrast-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent pointer-events-none" />

                  {/* Micro Telemetry Pill: Positioned at Top-Right to prevent overlap with bottom floating card */}
                  <div className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono font-medium shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
                    <span>Real-Time Telemetry</span>
                  </div>
                </div>

                {/* Floating Trust KPI Card at Bottom Left */}
                <div className="relative sm:absolute -mt-5 sm:mt-0 sm:-bottom-5 sm:-left-4 z-30 inline-flex items-center gap-3.5 px-4.5 py-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#e2e0d8] hover:border-cyan-300 shadow-[0_14px_35px_rgba(15,23,42,0.12)] hover:shadow-[0_20px_45px_rgba(8,145,178,0.16)] hover:-translate-y-1 group/kpi transition-[transform,box-shadow,border-color] duration-250 cursor-default">
                  <div className="w-9 h-9 rounded-xl bg-cyan-50 group-hover/kpi:bg-cyan-600 border border-cyan-200/80 group-hover/kpi:border-cyan-600 flex items-center justify-center text-cyan-700 group-hover/kpi:text-white transition-colors duration-200 shrink-0 shadow-2xs">
                    <CheckCircle2 className="w-4.5 h-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase font-mono tracking-wider text-cyan-800 font-bold group-hover/kpi:text-cyan-900 transition-colors">
                      Accredited BPO Partner
                    </span>
                    <span className="block font-sans text-xs sm:text-[13px] font-bold text-slate-900 leading-tight">
                      99.8% SLA Delivery &bull; 15 Years Continuous Service
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
