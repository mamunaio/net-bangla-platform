"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Phone,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Award,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

const PARTNERSHIP_PILLARS = [
  {
    title: "Beacon of Reliability",
    desc: "Unwavering SLA accountability and dedicated shift management for operational continuity.",
    metric: "Carrier-Grade Uptime",
    icon: ShieldCheck,
  },
  {
    title: "Continuous Innovation",
    desc: "Adaptive speech analytics, intelligent IVR routing, and automated omnichannel workflows.",
    metric: "AI-Powered Velocity",
    icon: Sparkles,
  },
  {
    title: "Institutional Excellence",
    desc: "Bank-grade data confidentiality, Zero-Trust compliance, and certified supervisory QA pods.",
    metric: "Quality Governance",
    icon: Award,
  },
] as const;

export const PartnerSuccessSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  // Smooth pointer-following spotlight for CTA button
  const handleButtonPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section
      id="partner-for-success"
      className="py-14 sm:py-20 lg:py-24 bg-[#faf9f5] border-b border-[#e8e7e1] relative overflow-hidden"
      aria-label="Choose Net Bangla Limited - Your Partner for Success"
    >
      {/* Background Architectural Subtle Grid Pattern */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#091e300d_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60"
        aria-hidden="true"
      />

      {/* Main Container matching floating navbar and hero 1380px token */}
      <div className="mx-auto w-full max-w-[1380px] px-3 sm:px-6 lg:px-8 relative z-10">
        
        {/* Luxury Architectural Framed Container */}
        <div className="relative rounded-[20px] sm:rounded-[28px] bg-gradient-to-b from-white via-slate-50/70 to-white border border-slate-200/90 hover:border-cyan-400/40 shadow-[0_20px_60px_rgba(15,23,42,0.06),0_2px_10px_rgba(0,0,0,0.02)] p-6 sm:p-9 lg:p-12 overflow-hidden transition-colors duration-300">
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column (7 Cols): Editorial Strategic Narrative & Pillars */}
            <div className="lg:col-span-7">
              {/* Eyebrow Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-950 font-sans text-xs tracking-wider font-semibold mb-5 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_6px_rgba(6,182,212,0.5)] shrink-0" aria-hidden="true" />
                <span>Strategic Alliance &bull; Long-Term Success</span>
              </div>

              {/* Crisp High-Contrast Headline */}
              <h2 className="font-sans text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.12] font-bold text-slate-950 tracking-[-0.03em] mb-4 text-balance">
                Choose Net Bangla Limited{" "}
                <span className="text-cyan-700">
                  — Your Proven Partner for Success
                </span>
              </h2>

              {/* Grounded Institutional Narrative (Cleaned of unsubstantiated claims) */}
              <p className="font-sans text-[15px] sm:text-[16.5px] leading-[1.7] text-slate-700 font-normal mb-7 max-w-2xl text-balance">
                Net Bangla Limited engineers high-availability contact center infrastructure and business process outsourcing for forward-thinking enterprises. Backed by BASIS &amp; BACCO industry membership and institutional quality governance, we deliver committed SLAs, dedicated talent pods, and 24/7 operational continuity.
              </p>

              {/* 3 Core Value Dimensions: Precision Metric Cards with Rich Hover Animation */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
                {PARTNERSHIP_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="group relative p-4.5 sm:p-5 rounded-xl sm:rounded-2xl bg-white hover:bg-gradient-to-b hover:from-white hover:to-cyan-50/30 border border-slate-200/90 hover:border-cyan-400 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(6,182,212,0.18),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer select-none"
                    >
                      {/* Top Illuminated Accent Beam */}
                      <div
                        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        aria-hidden="true"
                      />

                      {/* Diagonal Luminous Shimmer Sweep on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-750 ease-out bg-gradient-to-r from-transparent via-white/80 to-transparent motion-reduce:hidden"
                      />

                      <div className="relative z-10">
                        {/* Top: Clean Micro-Badge with Icon */}
                        <div className="flex items-center justify-between mb-3">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 group-hover:bg-cyan-50 border border-slate-200/80 group-hover:border-cyan-300 text-slate-700 group-hover:text-cyan-900 transition-colors duration-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" aria-hidden="true" />
                            {pillar.metric}
                          </span>
                          <span className="w-7 h-7 rounded-lg bg-cyan-50/80 group-hover:bg-cyan-600 border border-cyan-100 group-hover:border-cyan-600 flex items-center justify-center text-cyan-700 group-hover:text-white transition-all duration-200 shadow-2xs">
                            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-sans text-[14px] sm:text-[15px] font-bold text-slate-950 mb-1.5 leading-snug group-hover:text-cyan-950 transition-colors">
                          {pillar.title}
                        </h3>

                        {/* Description */}
                        <p className="font-sans text-xs text-slate-600 leading-[1.65] m-0">
                          {pillar.desc}
                        </p>
                      </div>

                      {/* Bottom Active Indicator Line */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[2.5px] w-0 group-hover:w-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                      />
                    </div>
                  );
                })}
              </div>

              {/* High-Contrast Conversion Actions with Refined Hover Effects */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                {/* Primary CTA: Executive Obsidian Button with Spotlight & Arrow Tile */}
                <button
                  type="button"
                  onClick={(e) => openEnquiry("Strategic partnership consultation", e.currentTarget)}
                  onPointerMove={handleButtonPointerMove}
                  aria-haspopup="dialog"
                  className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 rounded-[10px] sm:rounded-[12px] bg-slate-950 hover:bg-slate-900 text-white font-sans text-sm font-semibold tracking-wide border border-slate-800 hover:border-cyan-400/50 shadow-[0_4px_16px_rgba(15,23,42,0.25)] hover:shadow-[0_12px_32px_rgba(6,182,212,0.35),0_2px_8px_rgba(0,0,0,0.15)] active:scale-[0.98] transition-all duration-300 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  {/* Slanted Internal Luminous Sheen Beam */}
                  <span
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent motion-reduce:hidden"
                    aria-hidden="true"
                  />

                  {/* Cursor spotlight */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 bg-[radial-gradient(130px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(6,182,212,0.25),transparent_75%)] motion-reduce:hidden"
                  />

                  <span className="relative z-10 font-bold">Schedule a Meeting with Us</span>

                  {/* Dedicated Arrow Tile */}
                  <span
                    aria-hidden="true"
                    className="relative z-10 w-7 h-7 rounded-[7px] bg-slate-800 group-hover/btn:bg-cyan-500 group-hover/btn:text-slate-950 border border-slate-700/80 group-hover/btn:border-cyan-400 flex items-center justify-center text-cyan-300 transition-all duration-200 flex-shrink-0"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </span>
                </button>

                {/* Secondary CTA: Direct Phone Hotline Capsule with Hover Effect */}
                <a
                  href="tel:+8801970711632"
                  className="group/tel inline-flex items-center justify-center gap-3 px-5 py-3 rounded-[10px] sm:rounded-[12px] bg-white hover:bg-cyan-50/80 border border-slate-200 hover:border-cyan-400 shadow-2xs hover:shadow-[0_8px_24px_rgba(6,182,212,0.15)] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                  aria-label="Direct line: +88 01970 711632"
                >
                  <div className="w-8 h-8 rounded-lg bg-cyan-100/90 group-hover/tel:bg-cyan-600 text-cyan-800 group-hover/tel:text-white flex items-center justify-center shrink-0 transition-colors duration-200 shadow-2xs">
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

            {/* Right Column (5 Cols): Editorial Layered Photography Showcase with Rich Hover Animations */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[480px] lg:max-w-none">
                
                {/* Primary Photo: Executive Advisory Meeting with Hover Zoom & Shimmer */}
                <div className="relative rounded-[20px] sm:rounded-[26px] overflow-hidden border border-slate-200/90 hover:border-cyan-400 shadow-[0_16px_45px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_55px_rgba(6,182,212,0.2),0_6px_20px_rgba(0,0,0,0.06)] hover:-translate-y-1 bg-slate-900 aspect-[4/3] group transition-all duration-500 cursor-pointer select-none">
                  {/* Photo with Slow Zoom and Filter Lift */}
                  <Image
                    src="/partner-success/executive-advisory-meeting.jpg"
                    alt="Net Bangla Executive Strategic Advisory Meeting"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 480px, 42vw"
                    className="object-cover object-center group-hover:scale-[1.08] transition-all duration-700 ease-out filter brightness-[0.88] contrast-[1.04] group-hover:brightness-[0.98] group-hover:contrast-[1.1]"
                  />

                  {/* Luminous Shimmer Sweep over photo */}
                  <div
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent z-10 motion-reduce:hidden"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent pointer-events-none" />

                  {/* Clean Badge Top Left */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/20 group-hover:border-cyan-400/50 text-white text-xs font-semibold shadow-md transition-colors duration-200">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                      </span>
                      <span>Executive Advisory &bull; Strategy</span>
                    </span>
                  </div>

                  {/* Bottom active accent line on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] w-0 group-hover:w-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 z-20 opacity-0 group-hover:opacity-100"
                  />
                </div>

                {/* Overlapping Secondary Photo: Digital Strategy Review with Hover Zoom & Shimmer */}
                <div className="relative -mt-16 sm:-mt-22 ml-auto w-[84%] sm:w-[80%] rounded-[18px] sm:rounded-[22px] overflow-hidden border-4 border-white hover:border-cyan-300 shadow-[0_20px_50px_rgba(15,23,42,0.16)] hover:shadow-[0_28px_65px_rgba(6,182,212,0.25)] hover:-translate-y-1.5 bg-slate-900 aspect-[16/10] z-20 group transition-all duration-500 cursor-pointer select-none">
                  <Image
                    src="/partner-success/digital-consulting-tablet.jpg"
                    alt="Net Bangla Digital Operations Review"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 400px, 35vw"
                    className="object-cover object-center group-hover:scale-[1.08] transition-all duration-700 ease-out filter brightness-[0.92] contrast-[1.04] group-hover:brightness-[1.02] group-hover:contrast-[1.1]"
                  />

                  {/* Luminous Shimmer Sweep over photo */}
                  <div
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent z-10 motion-reduce:hidden"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent pointer-events-none" />

                  {/* Micro Telemetry Pill */}
                  <div className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 group-hover:border-cyan-400/50 text-white text-[11px] font-mono font-medium shadow-md transition-colors duration-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
                    <span>Real-Time Telemetry</span>
                  </div>

                  {/* Bottom active accent line on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] w-0 group-hover:w-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 z-20 opacity-0 group-hover:opacity-100"
                  />
                </div>

                {/* Floating Trust KPI Card at Bottom Left (Substantiated Claims Only) */}
                <div className="relative sm:absolute -mt-5 sm:mt-0 sm:-bottom-5 sm:-left-4 z-30 inline-flex items-center gap-3.5 px-4.5 py-3.5 rounded-xl sm:rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 hover:border-cyan-400 shadow-[0_14px_35px_rgba(15,23,42,0.12)] hover:shadow-[0_20px_45px_rgba(6,182,212,0.18)] hover:-translate-y-1 group/kpi transition-all duration-300 cursor-pointer select-none">
                  <div className="w-9 h-9 rounded-lg bg-cyan-50 group-hover/kpi:bg-cyan-600 border border-cyan-200/80 group-hover/kpi:border-cyan-600 flex items-center justify-center text-cyan-700 group-hover/kpi:text-white transition-all duration-200 shrink-0 shadow-2xs group-hover/kpi:scale-105">
                    <CheckCircle2 className="w-4.5 h-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase font-mono tracking-wider text-cyan-800 font-bold group-hover/kpi:text-cyan-900 transition-colors">
                      Member: BASIS &amp; BACCO
                    </span>
                    <span className="block font-sans text-xs sm:text-[13px] font-bold text-slate-900 leading-tight">
                      Dedicated Pods &amp; Enterprise SLA Delivery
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
