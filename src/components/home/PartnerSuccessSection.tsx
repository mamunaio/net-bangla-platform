"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Phone,
  ShieldCheck,
  Sparkles,
  Award,
  CheckCircle2,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

const PARTNERSHIP_PILLARS = [
  {
    title: "Beacon of Reliability",
    desc: "Zero downtime & unwavering SLA accountability for mission-critical continuity.",
    icon: ShieldCheck,
    metric: "99.9% Telephony SLA",
  },
  {
    title: "Continuous Innovation",
    desc: "Adaptive speech analytics, intelligent IVR, and automated omnichannel workflows.",
    icon: Sparkles,
    metric: "AI-Powered Velocity",
  },
  {
    title: "Institutional Excellence",
    desc: "Bank-grade data confidentiality, Zero-Trust compliance, and rigorous QA frameworks.",
    icon: Award,
    metric: "ISO 9001 & 27001 Tier",
  },
] as const;

export const PartnerSuccessSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="partner-for-success"
      className="py-14 sm:py-20 lg:py-24 bg-[#faf9f5] border-b border-[#e8e7e1]"
      aria-label="Choose Net Bangla Limited - Your Partner for Success"
    >
      <div className="site-wrap">
        {/* Luxury Architectural Framed Container */}
        <div className="relative rounded-[32px] sm:rounded-[44px] bg-gradient-to-br from-white via-slate-50/90 to-sky-50/20 border border-slate-200/90 shadow-[0_20px_60px_rgba(24,24,27,0.06)] p-6 sm:p-10 lg:p-14 overflow-hidden">
          {/* Subtle Ambient Radial Lighting Bloom */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-[500px] h-[500px] bg-gradient-to-bl from-cyan-100/40 via-slate-100/20 to-transparent rounded-full blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-gradient-to-tr from-sky-100/30 via-slate-100/20 to-transparent rounded-full blur-2xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column (7 Cols): Editorial Strategic Narrative & Verbatim Content */}
            <div className="lg:col-span-7">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-900 font-sans text-xs tracking-wider font-semibold mb-5">
                <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
                <span>Strategic Alliance &bull; Long-Term Success</span>
              </div>

              {/* Crisp High-Contrast Headline (Zero Gradient Text Slop) */}
              <h2 className="font-sans text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.14] font-bold text-slate-950 tracking-[-0.03em] mb-5 text-balance">
                Choose Net Bangla Limited{" "}
                <span className="text-cyan-700">
                  — Your Proven Partner for Success
                </span>
              </h2>

              {/* Grounded Institutional Narrative */}
              <p className="font-sans text-[15px] sm:text-[16.5px] leading-[1.7] text-slate-700 font-normal mb-8 max-w-2xl text-balance">
                For over 15 years, Net Bangla Limited has engineered high-availability contact center infrastructure and business process outsourcing for regulated enterprises. Backed by full BTRC licensing, BACCO/BASIS apex membership, and dual ISO 9001 &amp; 27001 governance, we deliver guaranteed SLAs, dedicated talent pods, and 24/7/365 operational continuity.
              </p>

              {/* 3 Core Value Dimensions: Institutional Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5 mb-8">
                {PARTNERSHIP_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="group relative p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-cyan-300 hover:shadow-md hover:-translate-y-0.5 transition-[transform,box-shadow,border-color] duration-200 flex flex-col justify-between"
                    >
                      <div>
                        {/* Top: Icon Box & Single-Line Micro-Badge */}
                        <div className="flex items-center justify-between gap-1.5 mb-3">
                          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-cyan-50 border border-cyan-200/70 text-cyan-700 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-200 shrink-0">
                            <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                          </div>
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 whitespace-nowrap shrink-0">
                            {pillar.metric}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-sans text-sm font-bold text-slate-900 mb-1.5 leading-snug group-hover:text-cyan-800 transition-colors">
                          {pillar.title}
                        </h3>

                        {/* Description */}
                        <p className="font-sans text-xs text-slate-600 leading-[1.6] m-0">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* High-Contrast Conversion Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                <button
                  type="button"
                  onClick={(e) => openEnquiry("Strategic partnership consultation", e.currentTarget)}
                  aria-haspopup="dialog"
                  className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-slate-950 hover:bg-cyan-700 text-white font-sans text-sm font-semibold tracking-wide shadow-md hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[background-color,box-shadow,transform] duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>Schedule a Meeting with Us</span>
                  <ArrowUpRight className="w-4 h-4 text-cyan-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" aria-hidden="true" />
                </button>

                <a
                  href="tel:+8801970711632"
                  className="group inline-flex items-center justify-center gap-3 px-4 sm:px-5 py-2.5 rounded-full bg-slate-50 hover:bg-cyan-50/50 border border-slate-200 hover:border-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[background-color,border-color] duration-200 cursor-pointer"
                  aria-label="Direct line: +88 01970 711632"
                >
                  <div className="w-8 h-8 rounded-full bg-cyan-100/70 border border-cyan-200 flex items-center justify-center text-cyan-800 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-200 shrink-0">
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs uppercase tracking-wider text-slate-500 font-medium">
                      Call Anytime 24/7
                    </span>
                    <span className="block font-sans text-sm font-bold text-slate-900 group-hover:text-cyan-800 transition-colors whitespace-nowrap">
                      +88 01970 711632
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column (5 Cols): Editorial Layered Photography Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[480px] lg:max-w-none">
                {/* Subtle ambient lighting bloom */}
                <div
                  className="absolute -inset-2 bg-gradient-to-tr from-cyan-100/40 via-slate-100/30 to-transparent rounded-[36px] blur-xl opacity-80 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Primary Photo: Executive Advisory Meeting */}
                <div className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden border border-slate-200/90 shadow-[0_16px_45px_rgba(15,23,42,0.1)] bg-slate-100 aspect-[4/3] group">
                  <Image
                    src="/partner-success/executive-advisory-meeting.jpg"
                    alt="Net Bangla Executive Strategic Advisory Meeting"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 480px, 42vw"
                    className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent pointer-events-none" />

                  {/* Clean Single Badge Top Left */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-white text-xs font-medium shadow-md">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" aria-hidden="true" />
                      <span>Executive Advisory &bull; Strategy</span>
                    </span>
                  </div>
                </div>

                {/* Overlapping Secondary Photo: Digital Strategy Review */}
                <div className="relative -mt-14 sm:-mt-20 ml-auto w-[84%] sm:w-[80%] rounded-[24px] sm:rounded-[28px] overflow-hidden border-4 border-white shadow-[0_20px_50px_rgba(15,23,42,0.18)] bg-slate-100 aspect-[16/10] z-20 group">
                  <Image
                    src="/partner-success/digital-consulting-tablet.jpg"
                    alt="Net Bangla Digital Operations Review"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 400px, 35vw"
                    className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating Trust KPI Card at Bottom Left */}
                <div className="relative sm:absolute -mt-4 sm:mt-0 sm:-bottom-4 sm:-left-3 z-30 inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
                  <div className="w-8.5 h-8.5 rounded-xl bg-cyan-50 border border-cyan-200/60 flex items-center justify-center text-cyan-700 shrink-0">
                    <CheckCircle2 className="w-4.5 h-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-cyan-800 font-bold">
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
