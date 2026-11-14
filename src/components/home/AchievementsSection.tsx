"use client";

import React from "react";
import Image from "next/image";
import {
  Workflow,
  Users2,
  Award,
  Handshake,
  ArrowUpRight,
  Phone,
  Headphones,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Radio,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

// Hoisted Static Constants (Zero Heap Re-allocations during modal state updates)
const ACHIEVEMENTS = [
  {
    metric: "352+",
    label: "Projects Completed",
    subtext: "Delivered across 12+ regulated industry sectors",
    badge: "100% SLA Delivered",
    icon: Workflow,
  },
  {
    metric: "120+",
    label: "Happy Customers",
    subtext: "Government, NGOs & global enterprise accounts",
    badge: "98% Client Retention",
    icon: Users2,
  },
  {
    metric: "12",
    label: "Awards Received",
    subtext: "National & apex industry BPO excellence accolades",
    badge: "National Recognition",
    icon: Award,
  },
  {
    metric: "15+",
    label: "Years In Service",
    subtext: "Continuous digital operations & carrier uptime since 2011",
    badge: "Since 2011 Proven",
    icon: Handshake,
  },
] as const;

const CX_PILLARS = [
  {
    title: "Omnichannel Contact Center & Customer Care",
    desc: "Blended inbound customer support, 24/7 technical helpdesks, outbound lead acceleration, and instant omnichannel ticketing.",
    icon: Headphones,
    badge: "24/7/365 Active",
    pills: [
      "Inbound Voice & Intelligent IVR Routing",
      "Live Chat, WhatsApp & Email Blended Queues",
      "Bi-Directional CRM Synchronization (Salesforce, Zendesk)",
    ],
  },
  {
    title: "Bank-Grade QA & Security Compliance",
    desc: "100% call recording, supervisor whisper coaching, ISO & PCI-DSS compliance frameworks, and strict Zero-Trust client confidentiality.",
    icon: ShieldCheck,
    badge: "Zero-Trust Security",
    pills: [
      "100% Dual-Channel Voice & Screen Recording",
      "Supervisor Live Monitoring & Whisper Coaching",
      "ISO 9001 & ISO 27001 InfoSec Aligned",
    ],
  },
  {
    title: "Scalable Dedicated Specialist Pods",
    desc: "Fast deployment of domain-certified, university-graduated agents custom-trained on your specific SOPs with dedicated leadership oversight.",
    icon: TrendingUp,
    badge: "<48h Rapid Ramp",
    pills: [
      "Dedicated Team Lead & Quality Analyst per Pod",
      "Custom SLA & KPI Performance Benchmarks",
      "Elastic Shift Scaling for Volume Spikes",
    ],
  },
] as const;

export const AchievementsSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="achievements"
      className="py-16 sm:py-24 lg:py-28 bg-[#faf9f5] border-b border-[#e8e7e1] relative overflow-hidden"
      aria-label="Our Trusted Achievements & Strategic Partnership"
    >
      {/* Subtle Architectural Dot Grid Overlay */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#091e300d_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60"
        aria-hidden="true"
      />

      <div className="site-wrap relative z-10">
        {/* =========================================================
            PART 1: OUR TRUSTED ACHIEVEMENTS (4 TELEMETRY CARDS)
            ========================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-950 font-sans text-xs tracking-wider font-semibold mb-5">
            <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
            <span>Proven Track Record &bull; Operational Telemetry</span>
          </div>

          {/* Crisp High-Contrast Headline */}
          <h2 className="font-sans text-[32px] sm:text-[44px] lg:text-[48px] leading-[1.12] font-bold text-slate-950 tracking-[-0.03em] mb-4 text-balance">
            Our Trusted{" "}
            <span className="text-cyan-700">
              Achievements
            </span>
          </h2>

          <p className="font-sans text-[15.5px] sm:text-[17px] text-slate-700 leading-[1.7] text-balance max-w-2xl mx-auto font-normal">
            Over a decade of demonstrated execution excellence across high-regulation industries, government institutions, and global enterprise ecosystems.
          </p>
        </div>

        {/* 4 Counter Metric Telemetry Capsules Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-16 sm:mb-24">
          {ACHIEVEMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="group relative rounded-[28px] sm:rounded-[32px] bg-white border border-[#e2e0d8] hover:border-cyan-400/70 shadow-2xs hover:shadow-[0_20px_45px_rgba(8,145,178,0.1),0_4px_12px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 transition-[transform,box-shadow,border-color,background-color] duration-300 p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-default"
              >
                {/* Top Illuminated Accent Beam */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />

                <div>
                  {/* Card Top: Icon & Micro-Tag */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-cyan-50/90 group-hover:bg-cyan-600 border border-cyan-100 group-hover:border-cyan-600 text-cyan-800 group-hover:text-white transition-[background-color,border-color,color] duration-250 shrink-0 shadow-2xs">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100/90 group-hover:bg-cyan-50/90 border border-slate-200/80 group-hover:border-cyan-200 text-slate-700 group-hover:text-cyan-900 whitespace-nowrap shrink-0 transition-[background-color,border-color,color] duration-200">
                      {item.badge}
                    </span>
                  </div>

                  {/* Primary Large Counter Metric in Solid Slate Ink */}
                  <div className="font-sans text-[44px] sm:text-[50px] font-black text-slate-950 group-hover:text-cyan-950 tracking-[-0.035em] leading-none mb-2.5 tabular-nums transition-colors duration-200">
                    {item.metric}
                  </div>

                  {/* Verbatim Label */}
                  <h3 className="font-sans text-[16px] font-bold text-slate-950 group-hover:text-cyan-900 mb-1.5 leading-snug transition-colors">
                    {item.label}
                  </h3>

                  <p className="font-sans text-xs sm:text-[12.5px] text-slate-600 leading-relaxed m-0">
                    {item.subtext}
                  </p>
                </div>

                {/* Card Bottom Hairline Indicator */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0 group-hover:scale-110 transition-transform duration-200" aria-hidden="true" />
                    <span className="font-sans text-[11.5px] text-slate-600 font-medium">Verified Metric</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 group-hover:text-slate-600 transition-colors">
                    SLA Audited
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* =========================================================
            PART 2: STRATEGIC PARTNERSHIP & SUSTAINABLE GROWTH
            (Complete Executive Master Redesign)
            ========================================================= */}
        <div className="mb-10 sm:mb-14">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-950 font-sans text-xs tracking-wider font-semibold mb-5">
              <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
              <span>Strategic Partnership &bull; Sustainable Growth</span>
            </div>

            <h3 className="font-sans text-[30px] sm:text-[42px] lg:text-[46px] leading-[1.14] font-bold text-slate-950 tracking-[-0.03em] mb-4 text-balance">
              We are your strategic partner on the journey to{" "}
              <span className="text-cyan-700">
                Sustainable Success
              </span>
            </h3>

            <p className="font-sans text-[15.5px] sm:text-[17px] text-slate-700 leading-[1.7] max-w-2xl mx-auto font-normal text-balance">
              Behind every resilient enterprise is an unwavering operational engine. Net Bangla Limited unites domain-expert talent, AI-augmented contact center infrastructure, and continuous QA governance to deliver measurable agility and long-term client value.
            </p>
          </div>

          {/* 3 Specialized Operational Pillars: Expansive 3-Column Architecture */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-14">
            {CX_PILLARS.map((pillar) => {
              const PillarIcon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[28px] sm:rounded-[32px] bg-white border border-[#e2e0d8] hover:border-cyan-400/60 shadow-[0_12px_35px_rgba(0,0,0,0.04)] hover:shadow-[0_22px_50px_rgba(8,145,178,0.1),0_4px_14px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 transition-[transform,box-shadow,border-color] duration-300 p-6 sm:p-8 flex flex-col justify-between group overflow-hidden relative cursor-default"
                >
                  {/* Top Ambient Sheen Beam */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden="true"
                  />

                  <div>
                    {/* Top: Icon Box & Live Badge */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-cyan-50/90 group-hover:bg-cyan-600 border border-cyan-100 group-hover:border-cyan-600 text-cyan-800 group-hover:text-white flex items-center justify-center shrink-0 shadow-2xs transition-[background-color,border-color,color] duration-300">
                        <PillarIcon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-cyan-50 group-hover:bg-cyan-100/90 border border-cyan-200/80 text-cyan-900 shrink-0 transition-colors">
                        {pillar.badge}
                      </span>
                    </div>

                    {/* Pillar Title */}
                    <h4 className="font-sans text-lg sm:text-[19px] font-bold text-slate-950 group-hover:text-cyan-950 tracking-tight leading-snug mb-2.5 transition-colors">
                      {pillar.title}
                    </h4>

                    {/* Narrative Description */}
                    <p className="font-sans text-xs sm:text-[13px] text-slate-600 leading-[1.68] mb-6">
                      {pillar.desc}
                    </p>

                    {/* Operational Delivery Capabilities Checklist */}
                    <div className="space-y-2.5 pt-4 border-t border-slate-100">
                      {pillar.pills.map((pill) => (
                        <div key={pill} className="flex items-center gap-2.5 text-xs sm:text-[12.5px] text-slate-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 group-hover:bg-cyan-500 shrink-0 transition-colors" aria-hidden="true" />
                          <span className="font-medium">{pill}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Micro Trust Guarantee Indicator */}
                  <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-mono text-[11px] text-cyan-800 font-semibold uppercase tracking-wider">
                      Service Guarantee
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 group-hover:text-slate-600 transition-colors">
                      SLA Committed
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Grand Operations Command Deck (Wide Cinema-Grade Live Telemetry Showcase) */}
          <div className="relative rounded-[32px] sm:rounded-[40px] bg-slate-950 border border-slate-800/90 hover:border-cyan-500/40 shadow-[0_24px_65px_rgba(15,23,42,0.3)] overflow-hidden group/deck transition-[border-color,box-shadow] duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              
              {/* Left Wing (5 Cols): Authentic Operations Photography & Live HUD */}
              <div className="lg:col-span-5 min-h-[340px] sm:min-h-[420px] lg:min-h-full relative overflow-hidden bg-slate-900 group/img flex flex-col justify-end p-6 sm:p-8">
                <Image
                  src="/partner-success/cx-operations-specialists.jpg"
                  alt="Net Bangla Contact Center Specialists Delivering Customer Care"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center group-hover/deck:scale-[1.03] transition-transform duration-700 ease-out filter brightness-[0.88] contrast-[1.08]"
                />

                {/* Cinematic Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />

                {/* Floating Operational HUD */}
                <div className="relative z-10 max-w-sm">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/20 text-white text-xs font-semibold mb-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                    <span>Live Shift &bull; Dhaka Operations Hub</span>
                  </div>
                  <h5 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mb-1">
                    Carrier-Grade Voice &amp; BPO Operations
                  </h5>
                  <p className="font-sans text-xs sm:text-[13px] text-slate-300 leading-relaxed font-normal">
                    Equipped with E1/SIP trunks, supervisory QA whisper lines, and dedicated supervisor pods.
                  </p>
                </div>
              </div>

              {/* Right Wing (7 Cols): Executive Telemetry & Action Engine */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between relative z-10">
                <div>
                  {/* Console Header Status Row */}
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800/90 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-mono font-semibold tracking-wider text-emerald-400 uppercase">
                        Active Telemetry Telephony Stream
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-slate-300 text-xs font-mono">
                      <Radio className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span>Dhaka HQ &bull; Tier-1 Carrier Trunks</span>
                    </div>
                  </div>

                  {/* Headline in Command Deck */}
                  <h4 className="font-sans text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug mb-3">
                    Proven SLA Precision &bull; Bank-Grade Execution
                  </h4>
                  <p className="font-sans text-sm sm:text-[14.5px] text-slate-300 leading-relaxed font-normal mb-7">
                    Every inbound inquiry, outbound conversion campaign, and back-office dataset is governed by strict ISO-certified performance benchmarks and real-time supervisory audit trails.
                  </p>

                  {/* 3 Calibrated Telemetry KPI Docks (Bank-Grade Solid White Ink) */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-slate-800 mb-8 text-center group-hover/deck:border-slate-700/80 transition-colors duration-200">
                    <div className="px-1 py-1">
                      <span className="block font-mono text-[10.5px] sm:text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1.5">
                        First-Contact
                      </span>
                      <span className="block font-sans text-2xl sm:text-3xl font-black text-white tracking-tight leading-none mb-1.5 tabular-nums">
                        99.8%
                      </span>
                      <span className="block text-[11px] sm:text-xs text-slate-400 font-medium">
                        Resolution SLA
                      </span>
                    </div>

                    <div className="px-1 py-1 border-x border-slate-800">
                      <span className="block font-mono text-[10.5px] sm:text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1.5">
                        Queue Speed
                      </span>
                      <span className="block font-sans text-2xl sm:text-3xl font-black text-white tracking-tight leading-none mb-1.5 tabular-nums">
                        &lt; 15s
                      </span>
                      <span className="block text-[11px] sm:text-xs text-slate-400 font-medium">
                        Avg. Response
                      </span>
                    </div>

                    <div className="px-1 py-1">
                      <span className="block font-mono text-[10.5px] sm:text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1.5">
                        Compliance
                      </span>
                      <span className="block font-sans text-2xl sm:text-3xl font-black text-white tracking-tight leading-none mb-1.5 tabular-nums">
                        100%
                      </span>
                      <span className="block text-[11px] sm:text-xs text-slate-400 font-medium">
                        QA &amp; Audit
                      </span>
                    </div>
                  </div>
                </div>

                {/* Conversion Actions Row & Trust Guarantees */}
                <div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-6">
                    {/* Primary Action: Executive Luminous Glass Pill */}
                    <button
                      type="button"
                      onClick={(e) =>
                        openEnquiry(
                          "Contact Center & Strategic BPO Partnership",
                          e.currentTarget
                        )
                      }
                      aria-haspopup="dialog"
                      className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white font-sans text-sm font-semibold tracking-wide border border-cyan-400/40 shadow-[0_4px_20px_rgba(6,182,212,0.35)] hover:shadow-[0_8px_30px_rgba(6,182,212,0.5)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer whitespace-nowrap"
                    >
                      {/* Slanted Internal Luminous Sheen Beam */}
                      <div
                        className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-[250%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                        aria-hidden="true"
                      />
                      <span className="relative z-10 font-bold">Explore Strategic BPO Solutions</span>
                      <ArrowUpRight className="relative z-10 w-4 h-4 text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200 shrink-0" aria-hidden="true" />
                    </button>

                    {/* Secondary Action: Direct Phone Hotline Capsule */}
                    <a
                      href="tel:+8801970711632"
                      className="group/tel inline-flex items-center justify-center gap-3 px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/50 shadow-2xs hover:shadow-xs active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer"
                      aria-label="Direct line: +88 01970 711632"
                    >
                      <div className="w-8 h-8 rounded-full bg-cyan-950 border border-cyan-700/60 group-hover/tel:bg-cyan-600 text-cyan-300 group-hover/tel:text-white flex items-center justify-center shrink-0 transition-colors duration-200 shadow-2xs">
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <div className="text-left">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400 font-semibold leading-tight">
                          Call Anytime 24/7
                        </span>
                        <span className="block font-mono text-sm font-bold text-white group-hover/tel:text-cyan-300 transition-colors whitespace-nowrap leading-tight">
                          +88 01970 711632
                        </span>
                      </div>
                    </a>
                  </div>

                  {/* Horizontal Enterprise Guarantees Strip */}
                  <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-y-2 gap-x-4 sm:gap-x-6 text-xs text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span className="text-slate-300 font-medium">Zero Operational Downtime</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span className="text-slate-300 font-medium">Dedicated QA &amp; Account Lead</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span className="text-slate-300 font-medium">Transparent KPI Reporting</span>
                    </div>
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
