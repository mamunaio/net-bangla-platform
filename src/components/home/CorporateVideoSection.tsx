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
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

// Hoisted Static Constants (Zero Heap Allocations on Re-render)
const VIDEO_PILLARS = [
  {
    title: "Omnichannel BPO & Contact Center",
    desc: "24/7/365 multilingual customer care, telemarketing velocity, and end-to-end CRM management.",
    metricBadge: "99.8% FCR • <15s Queue SLA",
    icon: Headphones,
  },
  {
    title: "Enterprise IT & Data Infrastructure",
    desc: "Bank-grade data center design, network security, and mission-critical system administration.",
    metricBadge: "Bank-Grade Tier-3 • ISO 27001",
    icon: Server,
  },
  {
    title: "Global Multi-Sector Scalability",
    desc: "Proven execution across government, telecom, banking, healthcare, and multinational enterprises.",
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
      className="py-16 sm:py-24 lg:py-28 bg-[#faf9f5] border-b border-[#e8e7e1]"
      aria-label="Corporate Film - Inside Net Bangla Enterprise Capability"
    >
      <div className="site-wrap">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-900 font-sans text-xs tracking-wider font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
            <span>Official Corporate Film &bull; Enterprise Capability</span>
          </div>

          {/* Grammatically Authoritative Headline (Zero Gradient Text Slop) */}
          <h2 className="font-sans text-[30px] sm:text-[42px] lg:text-[46px] leading-[1.14] font-bold text-slate-950 tracking-[-0.03em] mb-4 text-balance">
            Inside Net Bangla:{" "}
            <span className="text-cyan-700">
              15 Years of Institutional BPO &amp; Contact Center Excellence
            </span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-slate-600 leading-[1.7] mb-8 text-balance">
            Take an operational facility tour inside Net Bangla Limited. Inspect our 24/7/365 contact center infrastructure, enterprise telecom trunks, and the dedicated teams delivering guaranteed SLAs for government, banking, and multinational partners.
          </p>

          {/* Primary CTA Button with Dialog Semantics */}
          <div className="inline-flex items-center justify-center">
            <button
              type="button"
              onClick={(e) =>
                openEnquiry("Corporate Video Consultation", e.currentTarget)
              }
              aria-haspopup="dialog"
              className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-slate-950 hover:bg-cyan-700 text-white font-sans text-sm font-semibold tracking-wide shadow-md hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[background-color,box-shadow,transform] duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>Schedule a Meeting with Us</span>
              <ArrowUpRight className="w-4 h-4 text-cyan-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Video Cinema Pedestal & Framed Player */}
        <div className="relative mx-auto max-w-5xl">
          {/* Frosted Frame Chassis */}
          <div className="relative rounded-[28px] sm:rounded-[36px] p-2.5 sm:p-4 bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
            <div className="relative aspect-[16/9] w-full rounded-[20px] sm:rounded-[28px] overflow-hidden bg-slate-950 border border-slate-200/60 shadow-inner">
              {!isPlaying ? (
                /* Poster Image with Accessible Focused Play Trigger */
                <div className="relative w-full h-full group">
                  <Image
                    src="/video/net-bangla-video-thumb.jpg"
                    alt="Net Bangla Limited Corporate Operational Facility Video"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1200px) 100vw, 1100px"
                    className="object-cover object-center group-hover:scale-101 transition-transform duration-500"
                  />

                  {/* Cinematic Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-slate-950/40 pointer-events-none" />

                  {/* Single Clean Top Bar Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-white text-xs font-medium shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" aria-hidden="true" />
                      <span>Net Bangla Corporate Documentary (2:24)</span>
                    </span>
                  </div>

                  {/* Scoped Play Button Centerpiece with Clean Focus State */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                    <button
                      ref={playButtonRef}
                      type="button"
                      onClick={() => setIsPlaying(true)}
                      aria-label="Play Net Bangla Corporate Film (Duration 2:24)"
                      className="group/btn relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-950/90 hover:bg-cyan-600 text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] hover:scale-105 active:scale-95 transition-[transform,box-shadow,background-color] duration-200 border-2 border-white/80 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white text-white translate-x-0.5" aria-hidden="true" />
                    </button>

                    <span className="mt-3 sm:mt-4 px-3.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-slate-200 text-xs font-semibold tracking-wide shadow-sm">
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
                    className="absolute top-3 right-3 z-30 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/85 hover:bg-slate-900 text-white border border-white/20 text-xs font-medium shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer transition-colors"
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

        {/* 3 Operational Highlights Beneath Video */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-10 sm:mt-14 max-w-5xl mx-auto">
          {VIDEO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-cyan-300 hover:shadow-md transition-[border-color,box-shadow] duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3.5">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-50 border border-cyan-200/70 text-cyan-700 shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-sans text-sm sm:text-[14.5px] font-bold text-slate-900 leading-snug">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="font-sans text-xs sm:text-[13px] text-slate-600 leading-[1.65] m-0 mb-4">
                    {pillar.desc}
                  </p>
                </div>

                {/* Specific Verifiable Metric Badge */}
                <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" aria-hidden="true" />
                  <span>{pillar.metricBadge}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
