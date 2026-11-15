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
  ShieldCheck,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

// ============================================================================
// HOISTED STATIC CONSTANTS (Authentic Capabilities, Zero AI Numbering/Jargon)
// ============================================================================
const VIDEO_PILLARS = [
  {
    title: "Omnichannel BPO & Contact Center",
    desc: "Multilingual inbound and outbound customer care, intelligent IVR routing, and real-time CRM ticketing synchronization.",
    metricBadge: "Multichannel • 24/7 Active",
    icon: Headphones,
  },
  {
    title: "Enterprise IT & Data Infrastructure",
    desc: "Redundant network backbones, secure telecom voice routing, and continuous monitored operational support.",
    metricBadge: "High Availability • Secure",
    icon: Server,
  },
  {
    title: "Multi-Sector Dedicated Scalability",
    desc: "Demonstrated execution across public sector, financial services, telecom, healthcare, and enterprise accounts.",
    metricBadge: "Enterprise Delivery • Scalable",
    icon: Globe2,
  },
] as const;

export const CorporateVideoSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();
  const [isPlaying, setIsPlaying] = useState(false);
  const playButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleButtonPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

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

      <div className="mx-auto w-full max-w-[1380px] px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-950 font-sans text-xs tracking-wider font-semibold mb-5">
            <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
            <span>Official Corporate Film &bull; Enterprise Capability</span>
          </div>

          {/* Authoritative Grounded Headline */}
          <h2 className="font-sans text-[32px] sm:text-[44px] lg:text-[48px] leading-[1.12] font-bold text-slate-950 tracking-[-0.03em] mb-4 text-balance">
            Inside Net Bangla:{" "}
            <span className="text-cyan-700">
              Institutional BPO &amp; Contact Center Excellence
            </span>
          </h2>

          <p className="font-sans text-[15.5px] sm:text-[17px] text-slate-700 leading-[1.7] max-w-2xl mx-auto font-normal text-balance">
            Take an operational facility tour inside Net Bangla Limited. Inspect our contact center facility in Aftabnagar, dedicated customer care floors, and trained specialists delivering reliable support for government, corporate, and multinational partners.
          </p>
        </div>

        {/* Video Cinema Pedestal & Framed Player */}
        <div className="relative mx-auto max-w-5xl mb-12 sm:mb-16">
          {/* Deep Obsidian Cinema Chassis */}
          <div className="relative rounded-[24px] sm:rounded-[30px] p-3 sm:p-5 bg-slate-950 border border-slate-800 hover:border-cyan-500/50 shadow-[0_24px_65px_rgba(15,23,42,0.35),0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_24px_70px_rgba(6,182,212,0.2)] transition-all duration-300 group/theater overflow-hidden">
            {/* Top Subtle Ambient Spotlight Glow */}
            <div
              className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-36 bg-gradient-to-b from-cyan-500/20 via-cyan-400/5 to-transparent blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Top Accent Beam */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover/theater:opacity-100 transition-opacity duration-300 z-20"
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
            <div className="relative aspect-[16/9] w-full rounded-[18px] sm:rounded-[24px] overflow-hidden bg-slate-950 border border-slate-800/80 shadow-2xl">
              {!isPlaying ? (
                /* Poster Image with Accessible Focused Play Trigger & Hover Animation */
                <div className="relative w-full h-full group">
                  <Image
                    src="/video/net-bangla-video-thumb.jpg"
                    alt="Net Bangla Limited Corporate Operational Facility Video"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1200px) 100vw, 1100px"
                    className="object-cover object-center group-hover/theater:scale-[1.06] transition-transform duration-700 ease-out filter brightness-[0.88] contrast-[1.08] group-hover/theater:brightness-[0.98] group-hover/theater:contrast-[1.12]"
                  />

                  {/* Cinematic Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/40 pointer-events-none z-[2]" />

                  {/* Diagonal Luminous Shimmer Light Sweep across thumbnail */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover/theater:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent motion-reduce:hidden z-[3]"
                  />

                  {/* Top Left Clean Status Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/20 group-hover/theater:border-cyan-400/60 text-white text-xs font-semibold shadow-md transition-colors duration-300">
                      <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400 shrink-0" aria-hidden="true" />
                      <span>Net Bangla Corporate Documentary (2:24)</span>
                    </span>
                  </div>

                  {/* Bottom Left Operations Hub Tag */}
                  <div className="absolute bottom-4 left-4 z-20 hidden sm:block">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 group-hover/theater:border-cyan-400/50 text-slate-200 text-xs font-medium transition-colors duration-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>Operations Hub &bull; Aftabnagar, Dhaka</span>
                    </span>
                  </div>

                  {/* Scoped Master Play Button Centerpiece with Hover Aura */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                    <button
                      ref={playButtonRef}
                      type="button"
                      onClick={() => setIsPlaying(true)}
                      aria-label="Play Net Bangla Corporate Film (Duration 2:24)"
                      className="group/btn relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/15 hover:bg-white backdrop-blur-md border border-white/40 hover:border-white shadow-[0_0_35px_rgba(6,182,212,0.4),inset_0_1px_2px_rgba(255,255,255,0.6)] hover:shadow-[0_0_55px_rgba(6,182,212,0.75),inset_0_1px_2px_rgba(255,255,255,1)] hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400"
                    >
                      {/* Outer Pulse Wave */}
                      <div
                        className="absolute -inset-3 rounded-full border border-cyan-400/40 animate-ping pointer-events-none opacity-40"
                        aria-hidden="true"
                      />
                      <Play
                        className="w-8 h-8 sm:w-9 sm:h-9 fill-white text-white group-hover/btn:fill-slate-950 group-hover/btn:text-slate-950 translate-x-0.5 transition-[fill,color] duration-300"
                        aria-hidden="true"
                      />
                    </button>

                    <span className="mt-4 px-4 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wide shadow-md group-hover/theater:border-cyan-400/60 group-hover/theater:text-cyan-200 transition-colors duration-300">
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

        {/* 3 Operational Highlights Beneath Video (Precision Executive Debrief Cards with Rich Hover) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto mb-12 sm:mb-16">
          {VIDEO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group relative rounded-[20px] sm:rounded-[24px] bg-white hover:bg-gradient-to-b hover:from-white hover:to-cyan-50/25 border border-[#e2e0d8] hover:border-cyan-400 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(8,145,178,0.15),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-default select-none"
              >
                {/* Top Illuminated Accent Beam */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />

                {/* Diagonal Luminous Shimmer Sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-750 ease-out bg-gradient-to-r from-transparent via-white/80 to-transparent motion-reduce:hidden"
                />

                <div className="relative z-10">
                  {/* Card Top: Icon & Metric Pill */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-50/90 group-hover:bg-cyan-600 border border-cyan-100 group-hover:border-cyan-600 text-cyan-800 group-hover:text-white flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 group-hover:shadow-[0_4px_16px_rgba(8,145,178,0.35)] transition-all duration-300">
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-3" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100/90 group-hover:bg-cyan-50/90 border border-slate-200/80 group-hover:border-cyan-300 text-slate-700 group-hover:text-cyan-900 shrink-0 transition-colors">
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

                {/* Verifiable Capability Footer */}
                <div className="relative z-10 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0 group-hover:scale-110 transition-transform duration-200" aria-hidden="true" />
                    <span>Audited Capability</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 group-hover:text-cyan-800 transition-colors font-medium">
                    SLA Backed
                  </span>
                </div>

                {/* Bottom Active Expansion Line */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[2.5px] w-0 group-hover:w-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                />
              </div>
            );
          })}
        </div>

        {/* High-Conversion Strategic Action Dock with Refined Buttons */}
        <div className="max-w-2xl mx-auto text-center pt-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 mb-6">
            {/* Primary Action Button: Executive Obsidian Glass Button with Sheen Ray & Arrow Tile */}
            <button
              type="button"
              onClick={(e) =>
                openEnquiry("Corporate Facility Tour & Consultation", e.currentTarget)
              }
              onPointerMove={handleButtonPointerMove}
              aria-haspopup="dialog"
              className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 rounded-[10px] sm:rounded-[12px] bg-slate-950 hover:bg-slate-900 text-white font-sans text-sm font-semibold tracking-wide border border-slate-800 hover:border-cyan-400/50 shadow-[0_4px_16px_rgba(15,23,42,0.25)] hover:shadow-[0_12px_32px_rgba(6,182,212,0.35),0_2px_8px_rgba(0,0,0,0.15)] active:scale-[0.98] transition-all duration-300 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              {/* Slanted Internal Luminous Sheen Beam */}
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-750 ease-out bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent motion-reduce:hidden"
                aria-hidden="true"
              />

              {/* Cursor Spotlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 bg-[radial-gradient(130px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(6,182,212,0.25),transparent_75%)] motion-reduce:hidden"
              />

              <span className="relative z-10 font-bold">Schedule an On-Site Facility Tour</span>

              {/* Dedicated Arrow Tile */}
              <span
                aria-hidden="true"
                className="relative z-10 w-7 h-7 rounded-[7px] bg-slate-800 group-hover/btn:bg-cyan-500 group-hover/btn:text-slate-950 border border-slate-700/80 group-hover/btn:border-cyan-400 flex items-center justify-center text-cyan-300 transition-all duration-200 flex-shrink-0"
              >
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </span>
            </button>

            {/* Secondary Action: Direct Phone Hotline Capsule */}
            <a
              href="tel:+8801970711632"
              onPointerMove={handleButtonPointerMove}
              className="group/tel relative overflow-hidden inline-flex items-center justify-center gap-3 px-5 py-3 rounded-[10px] sm:rounded-[12px] bg-white hover:bg-cyan-50/80 border border-slate-200 hover:border-cyan-400 shadow-2xs hover:shadow-[0_8px_24px_rgba(6,182,212,0.15)] active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
              aria-label="Direct line: +88 01970 711632"
            >
              {/* Cursor Spotlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover/tel:opacity-100 transition-opacity duration-200 bg-[radial-gradient(100px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(6,182,212,0.2),transparent_75%)] motion-reduce:hidden"
              />

              <div className="relative z-10 w-8 h-8 rounded-lg bg-cyan-100/90 group-hover/tel:bg-cyan-600 text-cyan-800 group-hover/tel:text-white flex items-center justify-center shrink-0 transition-colors duration-200 shadow-2xs">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="relative z-10 text-left">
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
