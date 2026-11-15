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
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

// ============================================================================
// ANIMATED NUMBER COUNTDOWN / COUNTER COMPONENT
// ============================================================================
interface AnimatedCounterProps {
  value: string;
  className?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value, className }) => {
  const [displayValue, setDisplayValue] = React.useState<string>(() => {
    // Generate initial zero-state value preserving prefix/suffix
    const match = value.match(/^([^0-9.]*)([0-9.]+)(.*)$/);
    if (!match) return value;
    const prefix = match[1] || "";
    const isDecimal = match[2].includes(".");
    const suffix = match[3] || "";
    return `${prefix}${isDecimal ? "0.0" : "0"}${suffix}`;
  });
  const ref = React.useRef<HTMLSpanElement>(null);
  const hasAnimated = React.useRef<boolean>(false);

  React.useEffect(() => {
    const match = value.match(/^([^0-9.]*)([0-9.]+)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const prefix = match[1] || "";
    const targetNum = parseFloat(match[2]);
    const isDecimal = match[2].includes(".");
    const decimalPlaces = isDecimal ? match[2].split(".")[1].length : 0;
    const suffix = match[3] || "";

    // If reduced motion is requested, instantly show the target value
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplayValue(value);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const duration = 1200; // 1.2s snappy count-up duration
          const startTime = performance.now();

          const step = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic for realistic deceleration
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentNum = targetNum * easeProgress;

            const formattedNum = isDecimal
              ? currentNum.toFixed(decimalPlaces)
              : Math.floor(currentNum).toString();

            setDisplayValue(`${prefix}${formattedNum}${suffix}`);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(value);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
};

// ============================================================================
// HOISTED STATIC CONSTANTS
// ============================================================================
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
    metric: "10+",
    label: "Years In Operations",
    subtext: "Continuous digital operations & high carrier uptime reliability",
    badge: "Enterprise Proven",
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

const COMMAND_DECK_INFO = [
  {
    title: "Omnichannel Support",
    tag: "24/7 Coverage",
    icon: Headphones,
    points: [
      "Inbound & outbound call handling",
      "Live chat, WhatsApp & email queues",
      "Ticketing & prompt query escalation",
    ],
  },
  {
    title: "Dedicated Talent",
    tag: "Trained Pods",
    icon: Users2,
    points: [
      "Domain-trained customer care agents",
      "Custom onboarding aligned to client SOPs",
      "Dedicated supervisor oversight per shift",
    ],
  },
  {
    title: "Quality & Security",
    tag: "Audited QA",
    icon: ShieldCheck,
    points: [
      "100% voice & screen recording",
      "Continuous supervisory quality scoring",
      "Strict data confidentiality & client NDAs",
    ],
  },
] as const;

export const AchievementsSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  const handleButtonPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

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

      <div className="mx-auto w-full max-w-[1380px] px-3 sm:px-6 lg:px-8 relative z-10">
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
                className="group relative rounded-[20px] sm:rounded-[24px] bg-white hover:bg-gradient-to-b hover:from-white hover:to-cyan-50/25 border border-[#e2e0d8] hover:border-cyan-400 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(8,145,178,0.16),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-default select-none"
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
                  {/* Card Top: Icon & Micro-Tag */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-cyan-50/90 group-hover:bg-cyan-600 border border-cyan-100 group-hover:border-cyan-600 text-cyan-800 group-hover:text-white group-hover:scale-105 group-hover:shadow-[0_4px_16px_rgba(8,145,178,0.35)] transition-all duration-300 shrink-0 shadow-2xs">
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-3" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100/90 group-hover:bg-cyan-50/90 border border-slate-200/80 group-hover:border-cyan-300 text-slate-700 group-hover:text-cyan-900 whitespace-nowrap shrink-0 transition-colors duration-200">
                      {item.badge}
                    </span>
                  </div>

                  {/* Primary Large Counter Metric with Animated Countdown */}
                  <div className="mb-2.5">
                    <AnimatedCounter
                      value={item.metric}
                      className="font-sans text-[44px] sm:text-[50px] font-black text-slate-950 group-hover:text-cyan-950 tracking-[-0.035em] leading-none tabular-nums transition-colors duration-200 block"
                    />
                  </div>

                  {/* Verbatim Label */}
                  <h3 className="font-sans text-[16px] font-bold text-slate-950 group-hover:text-cyan-900 mb-1.5 leading-snug transition-colors">
                    {item.label}
                  </h3>

                  <p className="font-sans text-xs sm:text-[12.5px] text-slate-600 leading-relaxed m-0">
                    {item.subtext}
                  </p>
                </div>

                {/* Card Bottom Hairline Indicator with Animated Accent Line */}
                <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0 group-hover:scale-110 transition-transform duration-200" aria-hidden="true" />
                    <span className="font-sans text-[11.5px] text-slate-600 font-medium">Verified Metric</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 group-hover:text-cyan-800 transition-colors font-medium">
                    SLA Audited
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

        {/* =========================================================
            PART 2: STRATEGIC PARTNERSHIP & SUSTAINABLE GROWTH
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
                  className="group relative rounded-[22px] sm:rounded-[26px] bg-white hover:bg-gradient-to-b hover:from-white hover:to-cyan-50/20 border border-[#e2e0d8] hover:border-cyan-400 shadow-[0_4px_16px_rgba(0,0,0,0.03)] hover:shadow-[0_22px_48px_rgba(8,145,178,0.15),0_6px_16px_rgba(0,0,0,0.03)] hover:-translate-y-2 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between overflow-hidden cursor-default select-none"
                >
                  {/* Top Ambient Sheen Beam */}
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
                    {/* Top: Icon Box & Live Badge */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-cyan-50/90 group-hover:bg-cyan-600 border border-cyan-100 group-hover:border-cyan-600 text-cyan-800 group-hover:text-white group-hover:scale-105 group-hover:shadow-[0_4px_16px_rgba(8,145,178,0.35)] flex items-center justify-center shrink-0 shadow-2xs transition-all duration-300">
                        <PillarIcon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-3" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-cyan-50 group-hover:bg-cyan-100/90 border border-cyan-200/80 group-hover:border-cyan-300 text-cyan-900 shrink-0 transition-colors">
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
                        <div key={pill} className="flex items-center gap-2.5 text-xs sm:text-[12.5px] text-slate-800 group/pill">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 group-hover:bg-cyan-500 group-hover:shadow-[0_0_8px_rgba(6,182,212,0.8)] shrink-0 transition-all" aria-hidden="true" />
                          <span className="font-medium group-hover:text-slate-950 transition-colors">{pill}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Micro Trust Guarantee Indicator */}
                  <div className="relative z-10 pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-mono text-[11px] text-cyan-800 font-semibold uppercase tracking-wider">
                      Service Guarantee
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 group-hover:text-cyan-800 transition-colors font-medium">
                      SLA Committed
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

          {/* Grand Operations Command Deck (Wide Cinema-Grade Live Operations Showcase) */}
          <div className="relative rounded-[24px] sm:rounded-[28px] bg-slate-950 border border-slate-800 hover:border-cyan-500/50 shadow-[0_24px_65px_rgba(15,23,42,0.3)] hover:shadow-[0_24px_70px_rgba(6,182,212,0.18)] overflow-hidden group/deck transition-all duration-300">
            {/* Top Illuminated Accent Beam */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover/deck:opacity-100 transition-opacity duration-300 z-20"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              
              {/* Left Wing (5 Cols): Authentic Operations Photography & Grounded Information */}
              <div className="lg:col-span-5 min-h-[360px] sm:min-h-[440px] lg:min-h-full relative overflow-hidden bg-slate-900 group/img flex flex-col justify-end p-6 sm:p-8">
                <Image
                  src="/partner-success/cx-operations-specialists.jpg"
                  alt="Net Bangla Contact Center Specialists Delivering Customer Care"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center group-hover/deck:scale-[1.08] transition-transform duration-700 ease-out filter brightness-[0.85] contrast-[1.08] group-hover/deck:brightness-[0.96] group-hover/deck:contrast-[1.12]"
                />

                {/* Cinematic Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent pointer-events-none z-[2]" />

                {/* Diagonal Luminous Shimmer Light Sweep across photo */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover/deck:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent motion-reduce:hidden z-[3]"
                />

                {/* Operations Overview Overlay */}
                <div className="relative z-10 max-w-sm">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/90 backdrop-blur-md border border-white/20 group-hover/deck:border-cyan-400/60 text-white text-xs font-semibold mb-3 shadow-lg transition-colors duration-300">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" aria-hidden="true" />
                    <span>Dhaka Operations Hub</span>
                  </div>
                  <h5 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mb-1">
                    Dedicated Contact Center Specialists
                  </h5>
                  <p className="font-sans text-xs sm:text-[13px] text-slate-300 leading-relaxed font-normal">
                    Trained customer service professionals delivering reliable support across voice, email, and digital channels.
                  </p>
                </div>
              </div>

              {/* Right Wing (7 Cols): Grounded Executive Capabilities & Action Engine */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between relative z-10">
                <div>
                  {/* Clean Grounded Operations Tag (AI Telephony Jargon Completely Removed) */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-800/40 text-cyan-300 text-xs font-mono font-medium mb-4">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" aria-hidden="true" />
                    <span>Enterprise Contact Center &amp; BPO Operations</span>
                  </div>

                  {/* Grounded Headline */}
                  <h4 className="font-sans text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug mb-2.5">
                    Operational Excellence &bull; Dedicated Supervision
                  </h4>
                  <p className="font-sans text-sm sm:text-[14.5px] text-slate-300 leading-relaxed font-normal mb-7">
                    We manage end-to-end customer care and business support operations with dedicated agents, structured quality audits, and clear performance benchmarks.
                  </p>

                  {/* 3 Core Operational Capability Cards (Authentic Enterprise Info, Zero AI Numbering) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
                    {COMMAND_DECK_INFO.map((card) => {
                      const Icon = card.icon;
                      return (
                        <div
                          key={card.title}
                          className="group/kpi relative p-4 sm:p-4.5 rounded-2xl bg-slate-900/90 hover:bg-slate-850 border border-slate-800 hover:border-cyan-500/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-default"
                        >
                          {/* Top Accent Beam */}
                          <div
                            className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover/kpi:opacity-100 transition-opacity duration-300"
                            aria-hidden="true"
                          />

                          <div>
                            {/* Top: Icon & Clean Tag */}
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-800/60 text-cyan-400 group-hover/kpi:bg-cyan-600 group-hover/kpi:text-white group-hover/kpi:border-cyan-500 transition-all duration-200 flex items-center justify-center shrink-0">
                                <Icon className="w-4 h-4" aria-hidden="true" />
                              </div>
                              <span className="font-mono text-[10px] sm:text-[10.5px] font-semibold px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300 group-hover/kpi:border-cyan-700/60 group-hover/kpi:text-cyan-300 transition-colors">
                                {card.tag}
                              </span>
                            </div>

                            {/* Card Title */}
                            <h5 className="font-sans text-[15px] font-bold text-white group-hover/kpi:text-cyan-200 transition-colors mb-2.5 leading-snug">
                              {card.title}
                            </h5>

                            {/* Bullet Points with Essential Info */}
                            <ul className="space-y-1.5 text-xs text-slate-300/90 m-0 p-0 list-none">
                              {card.points.map((pt) => (
                                <li key={pt} className="flex items-start gap-2 leading-relaxed">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" aria-hidden="true" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Bottom Active Indicator Line */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover/kpi:w-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 opacity-0 group-hover/kpi:opacity-100"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Conversion Actions Row & Trust Guarantees */}
                <div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-6">
                    {/* Primary Action: Obsidian/Cyan Precision Button with Pointer Cursor Spotlight */}
                    <button
                      type="button"
                      onClick={(e) =>
                        openEnquiry(
                          "Contact Center & Strategic BPO Partnership",
                          e.currentTarget
                        )
                      }
                      onPointerMove={handleButtonPointerMove}
                      aria-haspopup="dialog"
                      className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 rounded-[10px] sm:rounded-[12px] bg-cyan-600 hover:bg-cyan-500 text-white font-sans text-sm font-semibold tracking-wide border border-cyan-400/40 shadow-[0_4px_16px_rgba(6,182,212,0.35)] hover:shadow-[0_12px_32px_rgba(6,182,212,0.55),0_2px_8px_rgba(0,0,0,0.2)] active:scale-[0.98] transition-all duration-300 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 motion-reduce:transition-none"
                    >
                      {/* Slanted Internal Luminous Sheen Beam */}
                      <span
                        className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-750 ease-out bg-gradient-to-r from-transparent via-white/35 to-transparent motion-reduce:hidden"
                        aria-hidden="true"
                      />

                      {/* Cursor Spotlight */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 bg-[radial-gradient(130px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(255,255,255,0.35),transparent_75%)] motion-reduce:hidden"
                      />

                      <span className="relative z-10 font-bold">Explore Strategic BPO Solutions</span>

                      {/* Dedicated Arrow Tile */}
                      <span
                        aria-hidden="true"
                        className="relative z-10 w-7 h-7 rounded-[7px] bg-cyan-700/80 group-hover/btn:bg-white group-hover/btn:text-cyan-900 border border-cyan-400/40 group-hover/btn:border-white flex items-center justify-center text-white transition-all duration-200 flex-shrink-0"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </span>
                    </button>

                    {/* Secondary Action: Direct Phone Hotline Capsule with Hover Spotlight & Gilded Icon Tile */}
                    <a
                      href="tel:+8801970711632"
                      onPointerMove={handleButtonPointerMove}
                      className="group/tel relative overflow-hidden inline-flex items-center justify-center gap-3 px-5 py-3 rounded-[10px] sm:rounded-[12px] bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-400/60 shadow-2xs hover:shadow-[0_8px_24px_rgba(6,182,212,0.2)] active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                      aria-label="Direct line: +88 01970 711632"
                    >
                      {/* Cursor Spotlight */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-0 group-hover/tel:opacity-100 transition-opacity duration-200 bg-[radial-gradient(100px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(6,182,212,0.2),transparent_75%)] motion-reduce:hidden"
                      />

                      <div className="relative z-10 w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-700/60 group-hover/tel:bg-cyan-500 text-cyan-300 group-hover/tel:text-slate-950 group-hover/tel:border-cyan-400 group-hover/tel:shadow-[0_0_15px_rgba(6,182,212,0.6)] flex items-center justify-center shrink-0 transition-all duration-200 shadow-2xs">
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <div className="relative z-10 text-left">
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
                  <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-y-2 gap-x-4 sm:gap-x-6 text-xs text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span className="text-slate-300 font-medium">24/7 Operations Continuity</span>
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
