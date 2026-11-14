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
    metric: "352",
    label: "Projects Completed",
    subtext: "Delivered across 12+ industry sectors",
    badge: "100% SLA Delivered",
    icon: Workflow,
  },
  {
    metric: "120+",
    label: "Happy Customers",
    subtext: "Government, NGOs & global enterprises",
    badge: "98% Client Retention",
    icon: Users2,
  },
  {
    metric: "12",
    label: "Awards Received",
    subtext: "National & industry BPO accolades",
    badge: "National Recognition",
    icon: Award,
  },
  {
    metric: "15",
    label: "Years In Service",
    subtext: "Continuous digital operations since 2011",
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
      "Inbound Voice & IVR",
      "Live Chat & WhatsApp",
      "CRM Synchronization",
    ],
  },
  {
    title: "Bank-Grade QA & Security Compliance",
    desc: "100% call recording, supervisor whisper coaching, ISO & PCI-DSS compliance frameworks, and strict Zero-Trust client confidentiality.",
    icon: ShieldCheck,
    badge: "Zero-Trust Security",
    pills: [
      "100% Call Recording",
      "Role-Based Access",
      "Institutional Audits",
    ],
  },
  {
    title: "Scalable Dedicated Specialist Pods",
    desc: "Fast deployment of domain-certified, university-graduated agents custom-trained on your SOPs with dedicated leadership oversight.",
    icon: TrendingUp,
    badge: "<48h Rapid Ramp",
    pills: [
      "Dedicated QA Lead",
      "Custom KPI Benchmarks",
      "Elastic Shift Scaling",
    ],
  },
] as const;

export const AchievementsSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="achievements"
      className="py-14 sm:py-20 lg:py-24 bg-[#faf9f5] border-b border-[#e8e7e1]"
      aria-label="Our Trusted Achievements & Strategic Partnership"
    >
      <div className="site-wrap">
        {/* =========================================================
            PART 1: OUR TRUSTED ACHIEVEMENTS (4 TELEMETRY CARDS)
            ========================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-900 font-sans text-xs tracking-wider font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
            <span>Proven Track Record &bull; Operational Telemetry</span>
          </div>

          {/* Crisp High-Contrast Headline (Zero Gradient Text Slop) */}
          <h2 className="font-sans text-[30px] sm:text-[42px] lg:text-[46px] leading-[1.14] font-bold text-slate-950 tracking-[-0.03em] mb-4 text-balance">
            Our Trusted{" "}
            <span className="text-cyan-700">
              Achievements
            </span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-slate-600 leading-[1.7] text-balance">
            Over a decade of demonstrated execution excellence across high-regulation industries, government institutions, and global enterprise ecosystems.
          </p>
        </div>

        {/* 4 Counter Metric Capsules Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14 sm:mb-20">
          {ACHIEVEMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="group relative rounded-[28px] sm:rounded-[32px] bg-white border border-slate-200/90 shadow-2xs hover:border-cyan-300 hover:shadow-md hover:-translate-y-1 transition-[transform,box-shadow,border-color] duration-200 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  {/* Card Top: Icon & Micro-Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-cyan-50 border border-cyan-200/70 text-cyan-700 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-200 shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 whitespace-nowrap">
                      {item.badge}
                    </span>
                  </div>

                  {/* Primary Large Counter Metric in Solid Slate Ink */}
                  <div className="font-sans text-[42px] sm:text-[48px] font-black text-slate-950 tracking-[-0.03em] leading-none mb-2 tabular-nums">
                    {item.metric}
                  </div>

                  {/* Verbatim Label */}
                  <h3 className="font-sans text-base font-bold text-slate-900 group-hover:text-cyan-800 mb-1 leading-snug transition-colors">
                    {item.label}
                  </h3>

                  <p className="font-sans text-xs text-slate-600 leading-relaxed m-0">
                    {item.subtext}
                  </p>
                </div>

                {/* Card Bottom Hairline Indicator with Accessible Contrast */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" aria-hidden="true" />
                  <span>Verified Corporate Metric</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* =========================================================
            PART 2: STRATEGIC PARTNER & CONTACT CENTER SHOWCASE
            ========================================================= */}
        <div className="relative rounded-[32px] sm:rounded-[44px] bg-gradient-to-br from-white via-slate-50/90 to-sky-50/30 border border-slate-200/90 shadow-[0_20px_60px_rgba(24,24,27,0.06)] p-6 sm:p-10 lg:p-12 overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column (7 Cols): Editorial Narrative & Capabilities (DOM & Reading Order First) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Eyebrow */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-900 font-sans text-xs tracking-wider font-semibold mb-4">
                  <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
                  <span>Strategic Partnership &bull; Sustainable Growth</span>
                </div>

                {/* Headline in Solid High-Contrast Typography */}
                <h3 className="font-sans text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.18] font-bold text-slate-950 tracking-[-0.03em] mb-4 text-balance">
                  We are your strategic partner on the journey to{" "}
                  <span className="text-cyan-700">
                    Sustainable Success
                  </span>
                </h3>

                {/* Supportive Editorial Narrative */}
                <p className="font-sans text-sm sm:text-[15px] leading-[1.7] text-slate-700 font-normal mb-6 text-balance">
                  Behind every resilient organization is an unwavering operational engine. Net Bangla Limited unites domain-expert teams, AI-augmented contact center infrastructure, and continuous QA governance to deliver measurable business agility and long-term client value.
                </p>

                {/* 3 Operational Capabilities Micro-Bento Cards */}
                <div className="space-y-3 mb-7">
                  {CX_PILLARS.map((pillar) => {
                    const PillarIcon = pillar.icon;
                    return (
                      <div
                        key={pillar.title}
                        className="group/pill p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-cyan-300 hover:shadow-md transition-[border-color,box-shadow] duration-200"
                      >
                        <div className="flex items-start gap-3.5">
                          {/* Cohesive Brand Icon Box */}
                          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-cyan-50 border border-cyan-200/70 text-cyan-700 group-hover/pill:bg-cyan-600 group-hover/pill:text-white transition-colors duration-200 shrink-0 mt-0.5">
                            <PillarIcon className="w-4.5 h-4.5" aria-hidden="true" />
                          </div>

                          <div className="min-w-0 flex-1">
                            {/* Title & Badge */}
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <h4 className="font-sans text-sm sm:text-[14.5px] font-bold text-slate-900 leading-snug group-hover/pill:text-cyan-800 transition-colors">
                                {pillar.title}
                              </h4>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-800 shrink-0">
                                {pillar.badge}
                              </span>
                            </div>

                            {/* Description */}
                            <p className="font-sans text-xs text-slate-600 leading-[1.6] mb-2.5">
                              {pillar.desc}
                            </p>

                            {/* Feature Pills */}
                            <div className="flex flex-wrap items-center gap-1.5">
                              {pillar.pills.map((pill) => (
                                <span
                                  key={pill}
                                  className="inline-flex items-center text-xs px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-slate-700 font-medium"
                                >
                                  {pill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Conversion Actions Dock & Trust Guarantees */}
              <div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-5">
                  <button
                    type="button"
                    onClick={(e) =>
                      openEnquiry(
                        "Contact Center & Strategic BPO Partnership",
                        e.currentTarget
                      )
                    }
                    aria-haspopup="dialog"
                    className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-slate-950 hover:bg-cyan-700 text-white font-sans text-sm font-semibold tracking-wide shadow-md hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[background-color,box-shadow,transform] duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Strategic BPO Solutions</span>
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

                {/* Horizontal Enterprise Guarantees Strip */}
                <div className="pt-3.5 border-t border-slate-200/80 flex flex-wrap items-center gap-y-2 gap-x-4 sm:gap-x-6 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" aria-hidden="true" />
                    <span>Zero Operational Downtime</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" aria-hidden="true" />
                    <span>Dedicated QA &amp; Account Lead</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" aria-hidden="true" />
                    <span>Transparent KPI Reporting</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (5 Cols): Calibrated Executive Telemetry Console */}
            <div className="lg:col-span-5 relative flex flex-col justify-center">
              <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
                {/* Enterprise Dark Console Frame */}
                <div className="relative rounded-[28px] sm:rounded-[34px] bg-slate-950 border border-slate-800 shadow-[0_20px_50px_rgba(15,23,42,0.25)] p-3.5 sm:p-4 overflow-hidden">
                  {/* Console Top Status Bar */}
                  <div className="relative z-10 flex items-center justify-between pb-3 px-1 border-b border-slate-800 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                        Live CX Operations
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-slate-300 text-xs">
                      <Radio className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span>Dhaka Hub &bull; Tier-1</span>
                    </div>
                  </div>

                  {/* High-Resolution Specialists Photo (Standard Lazy Loaded) */}
                  <div className="relative rounded-[20px] sm:rounded-[24px] overflow-hidden aspect-[4/3] sm:aspect-[16/11] bg-slate-900 border border-slate-800 group">
                    <Image
                      src="/partner-success/cx-operations-specialists.jpg"
                      alt="Net Bangla Contact Center Specialists Delivering Customer Care"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
                    />

                    {/* Subtle Gradient Grounding */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />

                    {/* Floating Chip Inside Image (Bottom) */}
                    <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/15 text-white">
                      <div className="flex items-center gap-2 min-w-0">
                        <Headphones className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                        <span className="text-xs font-medium text-slate-200 truncate">
                          Multichannel Dedicated Specialist Pod
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-emerald-400 shrink-0">
                        Active 24/7
                      </span>
                    </div>
                  </div>

                  {/* Calibrated High-Contrast Telemetry Dock (WCAG AA Compliant) */}
                  <div className="relative z-10 mt-3 p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 grid grid-cols-3 gap-2 text-center">
                    <div className="px-1 py-1">
                      <span className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1">
                        First-Contact
                      </span>
                      <span className="block font-sans text-lg sm:text-xl font-bold text-emerald-400 tracking-tight leading-none mb-1">
                        99.8%
                      </span>
                      <span className="block text-[11px] text-slate-300">
                        Resolution SLA
                      </span>
                    </div>

                    <div className="px-1 py-1 border-x border-slate-800">
                      <span className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1">
                        Queue Speed
                      </span>
                      <span className="block font-sans text-lg sm:text-xl font-bold text-cyan-400 tracking-tight leading-none mb-1">
                        &lt;15s
                      </span>
                      <span className="block text-[11px] text-slate-300">
                        Avg. Response
                      </span>
                    </div>

                    <div className="px-1 py-1">
                      <span className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1">
                        Compliance
                      </span>
                      <span className="block font-sans text-lg sm:text-xl font-bold text-indigo-300 tracking-tight leading-none mb-1">
                        100%
                      </span>
                      <span className="block text-[11px] text-slate-300">
                        QA &amp; Audit
                      </span>
                    </div>
                  </div>

                  {/* Micro Trust Subtext under Telemetry */}
                  <div className="relative z-10 mt-2.5 px-2 flex items-center justify-between text-xs text-slate-300">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span>ISO 9001 &amp; 27001 Aligned</span>
                    </div>
                    <span className="text-slate-400">24/7/365 Monitored</span>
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
