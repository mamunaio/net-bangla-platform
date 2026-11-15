"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  Headphones,
  Calculator,
  BarChart3,
  Cpu,
  Phone,
  Landmark,
  Building2,
  Radio,
  HeartPulse,
  ShoppingBag,
  Globe2,
  Award,
  CheckCircle2,
  Server,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

export const CompanyIntroSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  // Smooth pointer-following spotlight for CTA button
  const handleButtonPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  // The 4 Core Architectural Modules (Strategic Outsourcing Moat)
  const architecturalModules = [
    {
      id: "omnichannel-cx",
      number: "01",
      icon: Headphones,
      title: "Omnichannel Contact Center & CX",
      subtitle: "High-Availability Trunks & 24/7 Shift Governance",
      description:
        "High-density inbound customer care, outbound telesales velocity, IVR/ACD routing, and unified CRM synchronization across WhatsApp, live chat, and voice.",
      metric: "< 15s Avg. Queue Answer",
      badge: "High First-Contact Resolution",
      href: "/#capability-operations",
      capabilities: [
        "24/7/365 Inbound & Outbound Calling",
        "CRM Integration (Salesforce, Zendesk, Zoho)",
        "Multilingual Voice (Bengali, English, Hindi)",
        "Real-Time Sentiment & Supervisory QA",
      ],
    },
    {
      id: "finance-accounting",
      number: "02",
      icon: Calculator,
      title: "Finance & Accounting (F&A) BPO",
      subtitle: "Enterprise Ledger Auditing & Payroll Accuracy",
      description:
        "Rigorous financial back-office operations governed by strict regulatory compliance, zero-leakage reconciliation, and certified accounting talent pods.",
      metric: "100% Audit Compliance",
      badge: "Mutual NDA Protected",
      href: "/#capability-operations",
      capabilities: [
        "General Ledger & Accounts Payable/Receivable",
        "Payroll Computation & Tax Filing Support",
        "Invoice Audit & Discrepancy Resolution",
        "KYC & Document Verification Processing",
      ],
    },
    {
      id: "applied-ai-analytics",
      number: "03",
      icon: BarChart3,
      title: "Applied AI & Data Intelligence",
      subtitle: "Predictive Analytics & Automated Workflows",
      description:
        "Transforming enterprise datasets into actionable executive intelligence with automated ETL pipelines, interactive BI dashboards, and custom AI agent workflows.",
      metric: "Real-Time Telemetry",
      badge: "InfoSec Aligned Governance",
      href: "/#capability-ai",
      capabilities: [
        "Executive PowerBI & Tableau Dashboards",
        "High-Throughput Data Annotation & RLHF",
        "Predictive Customer Churn & Sales Modeling",
        "Workflow Automation & Intelligent OCR",
      ],
    },
    {
      id: "enterprise-engineering",
      number: "04",
      icon: Cpu,
      title: "Software & Cloud Infrastructure",
      subtitle: "Scalable Platforms & 24/7 Managed Operations",
      description:
        "End-to-end full-stack digital platform engineering, scalable cloud infrastructure management on AWS/Azure, and 24/7 system administration with high availability.",
      metric: "High Availability Architecture",
      badge: "Continuous Deployment",
      href: "/#capability-engineering",
      capabilities: [
        "Enterprise Full-Stack Web & Portal Engineering",
        "Managed Cloud Hosting, Docker & Kubernetes",
        "24/7 Server Monitoring & Disaster Recovery",
        "API Gateway & Microservices Architecture",
      ],
    },
  ];

  // Regulated & Enterprise Industry Sectors
  const enterpriseSectors = [
    { name: "Government & Public", icon: Landmark },
    { name: "Banking & FinTech", icon: Building2 },
    { name: "Telecom & Networks", icon: Radio },
    { name: "Healthcare & Pharma", icon: HeartPulse },
    { name: "e-Commerce & FMCG", icon: ShoppingBag },
    { name: "Corporate Compliance", icon: ShieldCheck },
    { name: "Education & NGOs", icon: Globe2 },
    { name: "Multinationals & Tech", icon: Server },
  ];

  return (
    <section
      id="why-choose-us"
      className="py-16 sm:py-24 lg:py-28 bg-[#faf9f5] border-b border-[#e8e7e1] relative overflow-hidden"
      aria-label="Why Choose Net Bangla Limited • Strategic Outsourcing Architecture"
    >
      {/* Background Subtle Architectural Grid */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#091e300d_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60"
        aria-hidden="true"
      />

      {/* Main Container sharing the navbar and hero 1380px grid token */}
      <div className="mx-auto w-full max-w-[1380px] px-3 sm:px-6 lg:px-8 relative z-10">

        {/* 1. Architectural Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-900 font-sans text-xs tracking-wider font-semibold mb-4 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_6px_rgba(6,182,212,0.5)] shrink-0" aria-hidden="true" />
            <span>Why Choose Us &bull; Strategic Outsourcing Architecture</span>
          </div>

          <h2 className="font-sans text-[30px] sm:text-[42px] md:text-[48px] leading-[1.14] sm:leading-[1.1] font-bold text-slate-950 tracking-[-0.03em] mb-4 text-balance">
            Built for Operational Reliability.{" "}
            <span className="text-cyan-700">
              Engineered for Institutional Scale.
            </span>
          </h2>

          <p className="font-sans text-[15px] sm:text-[17px] text-slate-600 leading-[1.68] max-w-3xl mx-auto font-normal text-balance">
            Net Bangla Limited delivers bank-grade contact centers, financial BPO, and enterprise IT engineering—governed by BASIS &amp; BACCO industry membership, high-density workstation infrastructure, and institutional quality standards.
          </p>
        </div>

        {/* 2. PRIMARY MASTER BENTO: The Operational Engine + Sovereign Governance Shield */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 mb-10 sm:mb-14 items-stretch">

          {/* Card A (7 Columns): Authentic 400+ Seat Operations Hub Visual with Rich Image Hover Animation */}
          <div className="lg:col-span-7 relative rounded-[20px] sm:rounded-[26px] overflow-hidden border border-slate-200/90 hover:border-cyan-400 shadow-[0_16px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_24px_60px_rgba(6,182,212,0.18),0_6px_20px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] bg-slate-950 group flex flex-col justify-end p-6 sm:p-8 transition-all duration-500 cursor-pointer select-none">
            {/* Background Image with Rich Hover Zoom & Filter Transition */}
            <Image
              src="/why-choose-us/team-collaboration.jpg"
              alt="Net Bangla professional operations leadership and contact center specialists in Dhaka"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-center filter brightness-[0.68] contrast-[1.08] group-hover:brightness-[0.82] group-hover:contrast-[1.12] group-hover:scale-[1.07] transition-all duration-700 ease-out will-change-transform"
            />

            {/* Luminous Shimmer Sweep over image on hover */}
            <div
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent z-10 motion-reduce:hidden"
              aria-hidden="true"
            />

            {/* Gradient Overlays for crisp contrast and subtle cyan lighting */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent pointer-events-none z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_40%,rgba(6,182,212,0.18),transparent_75%)] pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Operational Flight Specs HUD Overlay */}
            <div className="relative z-20 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 group-hover:border-cyan-400/50 text-white text-xs font-semibold mb-3.5 transition-colors duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>Dhaka HQ Operations Center &bull; High-Density Facility</span>
              </div>

              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug mb-2 group-hover:text-cyan-100 transition-colors duration-300">
                400+ Production Workstation Facility in Aftabnagar, Dhaka
              </h3>
              <p className="text-sm sm:text-[14.5px] text-slate-200 leading-relaxed font-normal">
                Equipped with dual-redundant fiber optic backbones, online UPS + diesel generator power backup, carrier-grade voice trunks, and dedicated supervisory pods.
              </p>
            </div>

            {/* Bottom active accent line on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] w-0 group-hover:w-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 z-20 opacity-0 group-hover:opacity-100"
            />
          </div>

          {/* Card B (5 Columns): Sovereign Institutional Governance & Legal Assurance */}
          <div className="lg:col-span-5 rounded-[20px] sm:rounded-[26px] bg-white border border-slate-200/90 hover:border-cyan-400 shadow-[0_16px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_55px_rgba(6,182,212,0.16),0_6px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 p-6 sm:p-8 flex flex-col justify-between relative group transition-all duration-300 overflow-hidden">
            {/* Ambient glow & shimmer reflection */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-750 ease-out bg-gradient-to-r from-transparent via-white/80 to-transparent z-10 motion-reduce:hidden"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b from-white via-white to-cyan-50/30"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-50 group-hover:bg-cyan-100/80 border border-cyan-200/90 group-hover:border-cyan-300 text-cyan-900 text-xs font-semibold mb-4 transition-colors duration-200">
                <Award className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
                <span>Institutional Governance Moat</span>
              </div>

              <h3 className="font-sans text-2xl sm:text-[25px] font-bold text-slate-950 leading-[1.25] tracking-tight mb-3 group-hover:text-cyan-950 transition-colors">
                Regulatory Compliance, Zero-Trust NDA &amp; Enterprise Security
              </h3>

              <p className="font-sans text-sm sm:text-[14.5px] leading-[1.68] text-slate-600 mb-6 font-normal">
                Enterprise outsourcing requires ironclad legal legitimacy. Net Bangla operates under established corporate governance, providing confidentiality and quality assurance for financial institutions, telecoms, and corporations.
              </p>

              {/* Verified Accreditations / Membership Roster */}
              <div className="space-y-3 mb-6 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-800 group/item hover:translate-x-0.5 transition-transform">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-bold text-slate-950">Institutional BPO &amp; Customer Care Infrastructure</span>
                    <span className="block text-slate-500 text-[11.5px]">Standardized high-availability voice and digital operational pipelines</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-800 group/item hover:translate-x-0.5 transition-transform">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-bold text-slate-950">BASIS &amp; BACCO Association Member</span>
                    <span className="block text-slate-500 text-[11.5px]">Active member of apex national ITES and contact center trade bodies</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-800 group/item hover:translate-x-0.5 transition-transform">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-bold text-slate-950">Bank-Grade Quality &amp; Data Security Alignment</span>
                    <span className="block text-slate-500 text-[11.5px]">Rigorous quality management &amp; Zero-Trust info-security protocols</span>
                  </div>
                </div>
              </div>
            </div>

            {/* High-Conversion Engagement Row with Button Hover Effects */}
            <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 relative z-10">
              {/* Primary Action Button with Cursor Spotlight & Dedicated Arrow Tile */}
              <button
                type="button"
                onClick={(e) => openEnquiry("Strategic Outsourcing Consultation", e.currentTarget)}
                onPointerMove={handleButtonPointerMove}
                aria-haspopup="dialog"
                className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-3 px-5 sm:px-6 py-3 rounded-[10px] sm:rounded-[12px] bg-slate-950 hover:bg-slate-900 text-white font-sans text-sm font-semibold tracking-wide border border-slate-800 hover:border-cyan-400/50 shadow-[0_4px_16px_rgba(15,23,42,0.25)] hover:shadow-[0_12px_32px_rgba(6,182,212,0.35),0_2px_8px_rgba(0,0,0,0.15)] active:scale-[0.98] transition-all duration-300 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 motion-reduce:transition-none"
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

              {/* Secondary Action: Direct Phone Hotline Capsule with Hover Effect */}
              <a
                href="tel:+8801970711632"
                className="group/tel inline-flex items-center justify-center gap-2.5 px-4.5 py-3 rounded-[10px] sm:rounded-[12px] bg-slate-50 hover:bg-cyan-50/80 border border-slate-200 hover:border-cyan-400 hover:shadow-[0_6px_20px_rgba(6,182,212,0.15)] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                aria-label="Direct line: +88 01970 711632"
              >
                <div className="w-7 h-7 rounded-[7px] bg-cyan-100 group-hover/tel:bg-cyan-600 text-cyan-800 group-hover/tel:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div className="text-left font-mono text-xs font-bold text-slate-900 group-hover/tel:text-cyan-950 transition-colors duration-200 whitespace-nowrap">
                  +88 01970 711632
                </div>
              </a>
            </div>

            {/* Bottom active accent line on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] w-0 group-hover:w-24 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 z-20 opacity-0 group-hover:opacity-100"
            />
          </div>

        </div>

        {/* 3. THE 4 ARCHITECTURAL DELIVERY PILLARS (Bespoke Bento Architecture) */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-800 font-semibold block mb-1">
                Full-Lifecycle Execution Architecture
              </span>
              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Specialized Service Delivery Modules
              </h3>
            </div>

            <Link
              href="/#services"
              className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-slate-800 hover:text-cyan-950 px-4 py-2.5 rounded-full bg-white hover:bg-cyan-50/70 border border-slate-200/90 hover:border-cyan-400 shadow-2xs hover:shadow-[0_6px_18px_rgba(6,182,212,0.15)] active:scale-[0.98] transition-all duration-200 group"
            >
              <span>Explore Interactive Catalog</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-cyan-700 group-hover:text-cyan-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            {architecturalModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.id}
                  className="rounded-[20px] sm:rounded-[26px] bg-white border border-slate-200/90 hover:border-cyan-400 shadow-[0_12px_35px_rgba(0,0,0,0.04)] hover:shadow-[0_22px_50px_rgba(6,182,212,0.16),0_6px_18px_rgba(0,0,0,0.04)] hover:-translate-y-2 p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden"
                >
                  {/* Subtle shimmer sweep on card hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-750 ease-out bg-gradient-to-r from-transparent via-white/80 to-transparent z-10 motion-reduce:hidden"
                  />

                  <div className="relative z-10">
                    {/* Module Top Bar */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-cyan-50/90 group-hover:bg-cyan-600 border border-cyan-100 group-hover:border-cyan-500 flex items-center justify-center text-cyan-800 group-hover:text-white shrink-0 shadow-2xs group-hover:shadow-[0_6px_18px_rgba(6,182,212,0.35)] group-hover:scale-105 transition-all duration-300">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] font-bold text-cyan-800 group-hover:text-cyan-700 uppercase tracking-wider block transition-colors duration-200">
                            MODULE {mod.number}
                          </span>
                          <span className="font-mono text-xs text-slate-500 group-hover:text-slate-700 font-medium transition-colors duration-200">
                            {mod.metric}
                          </span>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-full bg-slate-100/90 group-hover:bg-cyan-50 border border-slate-200/80 group-hover:border-cyan-300 text-slate-700 group-hover:text-cyan-900 text-[11px] font-mono font-medium transition-colors duration-200">
                        {mod.badge}
                      </span>
                    </div>

                    <h4 className="font-sans text-xl sm:text-[22px] font-bold text-slate-950 group-hover:text-slate-900 tracking-tight leading-snug mb-2 transition-colors duration-200">
                      {mod.title}
                    </h4>
                    <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed mb-5">
                      {mod.description}
                    </p>

                    {/* Delivery Capabilities Checklist with Hover Feedback */}
                    <div className="space-y-2 pt-4 border-t border-slate-100 mb-6">
                      {mod.capabilities.map((cap) => (
                        <div key={cap} className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-800 group/bullet hover:translate-x-0.5 transition-transform">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 group-hover:bg-cyan-500 group-hover/bullet:scale-125 shrink-0 transition-transform duration-200" aria-hidden="true" />
                          <span className="font-medium">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Module Footer Link */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs relative z-10">
                    <Link
                      href={mod.href}
                      className="inline-flex items-center gap-1.5 font-semibold text-cyan-700 group-hover:text-cyan-900 group/link transition-colors duration-200"
                    >
                      <span>Explore domain specifications</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-cyan-600 group-hover:text-cyan-800 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-200" />
                    </Link>
                    <span className="text-slate-400 group-hover:text-slate-600 font-mono text-[11px] transition-colors duration-200">SLA Committed</span>
                  </div>

                  {/* Bottom active indicator line */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] w-0 group-hover:w-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 z-20 opacity-0 group-hover:opacity-100"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. REGULATED & ENTERPRISE MARKET SECTORS (Sovereign Ecosystem Bar) */}
        <div className="rounded-[20px] sm:rounded-[26px] bg-white border border-slate-200/90 hover:border-cyan-300/80 shadow-[0_14px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_45px_rgba(6,182,212,0.1)] p-6 sm:p-9 transition-all duration-300">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sm:mb-8 pb-6 border-b border-slate-100">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-800 font-semibold block mb-1">
                Domain Experience
              </span>
              <h3 className="font-sans text-2xl font-bold text-slate-950 tracking-tight">
                Enterprise Sectors We Empower
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md font-normal">
              Proven operational execution across mission-critical, institutional, and high-volume commercial markets.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
            {enterpriseSectors.map((sector) => {
              const SectorIcon = sector.icon;
              return (
                <div
                  key={sector.name}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-cyan-400 hover:shadow-[0_10px_24px_rgba(6,182,212,0.12),0_2px_6px_rgba(0,0,0,0.03)] hover:-translate-y-1 group cursor-pointer transition-all duration-200"
                >
                  <div className="w-8 h-8 rounded-lg bg-white group-hover:bg-gradient-to-br group-hover:from-cyan-500 group-hover:to-blue-600 border border-slate-200 group-hover:border-cyan-500 flex items-center justify-center text-cyan-800 group-hover:text-white shrink-0 group-hover:scale-110 group-hover:shadow-[0_4px_12px_rgba(6,182,212,0.25)] transition-all duration-200 shadow-2xs">
                    <SectorIcon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="font-sans text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-cyan-950 leading-snug transition-colors duration-200">
                    {sector.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
