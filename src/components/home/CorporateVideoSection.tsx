"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  Play,
  X,
  ArrowUpRight,
  Headphones,
  Server,
  Globe2,
  CheckCircle2,
  Phone,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

// Hoisted Static Constants (Zero Heap Allocations on Re-render)
const VIDEO_PILLARS = [
  {
    title: "Omnichannel BPO & Contact Center",
    desc: "24/7/365 multilingual inbound and outbound customer care, IVR routing velocity, and real-time CRM synchronization.",
    metricBadge: "99.8% FCR • <15s Queue SLA",
    icon: Headphones,
  },
  {
    title: "Enterprise IT & Data Infrastructure",
    desc: "Dual-redundant submarine fiber optic backbones, carrier-grade E1/SIP voice trunks, and 24/7 managed NOC security.",
    metricBadge: "Tier-3 Power • ISO 27001",
    icon: Server,
  },
  {
    title: "Global Multi-Sector Scalability",
    desc: "Proven execution across government, banking, telecom, healthcare, and multinational enterprise operations.",
    metricBadge: "15+ Years • BTRC Licensed",
    icon: Globe2,
  },
] as const;

export const CorporateVideoSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();
  const [isPlaying, setIsPlaying] = useState(false);
  const playButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleCloseVideo = () => {
    setIsPlaying(false);
    // Restore keyboard focus cleanly to play trigger
    setTimeout(() => {
      playButtonRef.current?.focus();
    }, 50);
  };

  return (
    <section
      id="corporate-film"
      className="py-16 sm:py-24 lg:py-28 bg-[#faf9f5] border-b border-[#e8e7e1] relative overflow-hidden"
      aria-label="Corporate Film - Inside Net Bangla Enterprise Capability"
    >
      {/* Subtle Architectural Dot Grid Overlay */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#091e300d_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60"
        aria-hidden="true"
      />

      <div className="site-wrap relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-950 font-sans text-xs tracking-wider font-semibold mb-5">
            <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
            <span>Official Corporate Film &bull; Enterprise Capability</span>
          </div>

          {/* Grammatically Authoritative Headline */}
          <h2 className="font-sans text-[32px] sm:text-[44px] lg:text-[50px] leading-[1.12] font-bold text-slate-950 tracking-[-0.03em] mb-5 text-balance">
            Inside Net Bangla:{" "}
            <span className="text-cyan-700">
              15 Years of Institutional BPO &amp; Contact Center Excellence
            </span>
          </h2>

          <p className="font-sans text-[15.5px] sm:text-[17.5px] text-slate-700 leading-[1.7] max-w-2xl mx-auto font-normal text-balance">
            Take an operational facility tour inside Net Bangla Limited. Inspect our 400+ seat contact center facility in Aftabnagar, carrier-grade voice trunks, and the dedicated specialists delivering guaranteed SLAs for government, banking, and multinational partners.
          </p>
        </div>

        {/* Video Cinema Pedestal & Framed Player */}
        <div className="relative mx-auto max-w-5xl mb-12 sm:mb-16">
          {/* Deep Obsidian Cinema Chassis */}
          <div className="relative rounded-[32px] sm:rounded-[42px] p-3 sm:p-5 bg-slate-950 border border-slate-800/90 hover:border-cyan-500/40 shadow-[0_25px_70px_rgba(15,23,42,0.35),0_4px_16px_rgba(0,0,0,0.2)] transition-[border-color,box-shadow] duration-300 group/theater overflow-hidden">
            {/* Top Subtle Ambient Spotlight Glow */}
            <div
              className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-36 bg-gradient-to-b from-cyan-500/15 via-cyan-400/5 to-transparent blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Theater Top HUD Bar */}
            <div className="relative z-10 flex items-center justify-between pb-3 sm:pb-3.5 px-2 border-b border-slate-800/80 mb-3 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" aria-hidden="true" />
                <span className="text-emerald-400 font-semibold uppercase tracking-wider text-[11px]">
                  Dhaka Operations Facility Tour
                </span>
              </div>
              <div className="flex items-center gap-3 text-slate-400 text-[11px]">
                <span className="hidden sm:inline">4K UHD Master</span>
                <span className="w-1 h-1 rounded-full bg-slate-700" aria-hidden="true" />
                <span>Duration: 2:24</span>
              </div>
            </div>

            {/* Screen Frame with Aspect Ratio */}
            <div className="relative aspect-[16/9] w-full rounded-[22px] sm:rounded-[30px] overflow-hidden bg-slate-950 border border-slate-800/80 shadow-2xl">
              {!isPlaying ? (
                /* Poster Image with Accessible Focused Play Trigger */
                <div className="relative w-full h-full group">
                  <Image
                    src="/video/net-bangla-video-thumb.jpg"
                    alt="Net Bangla Limited Corporate Operational Facility Video"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1200px) 100vw, 1100px"
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out filter brightness-[0.9] contrast-[1.05]"
                  />

                  {/* Cinematic Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-slate-950/40 pointer-events-none" />

                  {/* Top Left Clean Status Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/20 text-white text-xs font-semibold shadow-md">
                      <Radio className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span>Net Bangla Corporate Documentary (2:24)</span>
                    </span>
                  </div>

                  {/* Bottom Left Operations Hub Tag */}
                  <div className="absolute bottom-4 left-4 z-20 hidden sm:block">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-slate-200 text-xs font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>400+ Workstation Operations Hub &bull; Aftabnagar, Dhaka</span>
                    </span>
                  </div>

                  {/* Scoped Master Play Button Centerpiece */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                    <button
                      ref={playButtonRef}
                      type="button"
                      onClick={() => setIsPlaying(true)}
                      aria-label="Play Net Bangla Corporate Film (Duration 2:24)"
                      className="group/btn relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/10 hover:bg-white backdrop-blur-md border border-white/40 hover:border-white shadow-[0_0_35px_rgba(6,182,212,0.4),inset_0_1px_2px_rgba(255,255,255,0.6)] hover:shadow-[0_0_50px_rgba(6,182,212,0.7),inset_0_1px_2px_rgba(255,255,255,1)] hover:scale-105 active:scale-95 transition-[transform,box-shadow,background-color,border-color] duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400"
                    >
                      {/* Outer Pulse Wave */}
                      <div
                        className="absolute -inset-3 rounded-full border border-cyan-400/30 animate-ping pointer-events-none opacity-40"
                        aria-hidden="true"
                      />
                      <Play
                        className="w-8 h-8 sm:w-9 sm:h-9 fill-white text-white group-hover/btn:fill-slate-950 group-hover/btn:text-slate-950 translate-x-0.5 transition-[fill,color] duration-300"
                        aria-hidden="true"
                      />
                    </button>

                    <span className="mt-4 px-4 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wide shadow-md group-hover/theater:border-cyan-400/50 transition-colors">
                      Watch Facility Tour (2:24)
                    </span>
                  </div>
                </div>
              ) : (
                /* Interactive Responsive YouTube Embed with Exit Control */
                <div className="relative w-full h-full">
                  {/* Floating Accessible Exit Video Button */}
                  <button
                    type="button"
                    onClick={handleCloseVideo}
                    aria-label="Close corporate video and return to overview"
                    className="absolute top-4 right-4 z-30 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-950/90 hover:bg-slate-900 text-white border border-white/25 text-xs font-semibold shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer transition-colors"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Close Video</span>
                  </button>

                  <iframe
                    src="https://www.youtube-nocookie.com/embed/DU1KdB1n12E?autoplay=1&rel=0"
                    title="Net Bangla Limited Corporate Operational Facility Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3 Operational Highlights Beneath Video (Precision Executive Debrief Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto mb-12 sm:mb-16">
          {VIDEO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-[28px] sm:rounded-[32px] bg-white border border-[#e2e0d8] hover:border-cyan-400/60 shadow-[0_12px_35px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_45px_rgba(8,145,178,0.1),0_4px_14px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 transition-[transform,box-shadow,border-color] duration-300 p-6 sm:p-7 flex flex-col justify-between group overflow-hidden relative cursor-default"
              >
                {/* Top Illuminated Accent Beam */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />

                <div>
                  {/* Card Top: Icon & Metric Pill */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-cyan-50/90 group-hover:bg-cyan-600 border border-cyan-100 group-hover:border-cyan-600 text-cyan-800 group-hover:text-white flex items-center justify-center shrink-0 shadow-2xs transition-[background-color,border-color,color] duration-250">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-cyan-50 group-hover:bg-cyan-100/90 border border-cyan-200/80 text-cyan-900 shrink-0 transition-colors">
                      {pillar.metricBadge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-sans text-base sm:text-[17px] font-bold text-slate-950 group-hover:text-cyan-950 tracking-tight leading-snug mb-2 transition-colors">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-[13px] text-slate-600 leading-[1.68] mb-5">
                    {pillar.desc}
                  </p>
                </div>

                {/* Specific Verifiable Metric Footer */}
                <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" aria-hidden="true" />
                    <span>Audited Capability</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 group-hover:text-slate-600 transition-colors">
                    SLA Backed
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* High-Conversion Strategic Action Dock (Positioned at the Natural Finish of the Tour) */}
        <div className="max-w-2xl mx-auto text-center pt-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 mb-5">
            {/* Primary Action Button: Executive Obsidian Glass Button with Sheen Ray */}
            <button
              type="button"
              onClick={(e) =>
                openEnquiry("Corporate Facility Tour & Consultation", e.currentTarget)
              }
              aria-haspopup="dialog"
              className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-slate-950 hover:bg-slate-900 text-white font-sans text-sm font-semibold tracking-wide border border-slate-800 hover:border-cyan-400/50 shadow-[0_4px_16px_rgba(15,23,42,0.25)] hover:shadow-[0_8px_25px_rgba(8,145,178,0.3),0_2px_8px_rgba(0,0,0,0.15)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer whitespace-nowrap"
            >
              {/* Slanted Internal Luminous Sheen Beam */}
              <div
                className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-[250%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                aria-hidden="true"
              />
              <span className="relative z-10">Schedule an On-Site Facility Tour</span>
              <ArrowUpRight className="relative z-10 w-4 h-4 text-cyan-300 group-hover/btn:text-cyan-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200 shrink-0" aria-hidden="true" />
            </button>

            {/* Secondary Action: Direct Phone Hotline Capsule */}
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

          {/* Micro Guarantees Strip */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-4 sm:gap-x-6 text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" aria-hidden="true" />
              <span>Direct Executive Escort</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" aria-hidden="true" />
              <span>Mutual NDA Protected</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" aria-hidden="true" />
              <span>Dhaka HQ &bull; Aftabnagar Facility</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
