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
  Lock,
  Layers,
  Sparkles,
  Server,
  Users,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

export const CompanyIntroSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  // The 4 Core Architectural Modules (Strategic Outsourcing Moat)
  const architecturalModules = [
    {
      id: "omnichannel-cx",
      number: "01",
      icon: Headphones,
      title: "Omnichannel Contact Center & CX",
      subtitle: "Tier-1 Carrier Trunks & 24/7 Shift Governance",
      description:
        "High-density inbound customer care, outbound telesales velocity, IVR/ACD routing, and unified CRM synchronization across WhatsApp, live chat, and voice.",
      metric: "< 15s Avg. Queue Answer",
      badge: "99.8% First-Contact Resolution",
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
      subtitle: "Bank-Grade Ledger Auditing & Payroll Accuracy",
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
      badge: "ISO 27001 InfoSec Aligned",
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
      subtitle: "Next.js Platforms & 24/7 Managed NOC",
      description:
        "End-to-end full-stack digital platform engineering, scalable cloud infrastructure management on AWS/Azure, and 24/7 system administration with zero downtime.",
      metric: "99.99% System Uptime",
      badge: "Zero-Downtime Deployments",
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
    { name: "Law Enforcement", icon: ShieldCheck },
    { name: "Education & NGOs", icon: Globe2 },
    { name: "Multinationals & Tech", icon: Server },
  ];

  return (
    <section
      id="why-choose-us"
      className="py-20 sm:py-28 lg:py-32 bg-[#faf9f5] border-b border-[#e8e7e1] relative overflow-hidden"
      aria-label="Why Choose Net Bangla Limited • Strategic Outsourcing Architecture"
    >
      {/* Background Subtle Architectural Grid */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#091e300d_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60"
        aria-hidden="true"
      />

      <div className="site-wrap relative z-10">

        {/* 1. Architectural Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-900 font-sans text-xs tracking-wider font-semibold mb-5">
            <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
            <span>Why Choose Us &bull; Strategic Outsourcing Architecture</span>
          </div>

          <h2 className="font-sans text-[32px] sm:text-[44px] md:text-[52px] leading-[1.12] sm:leading-[1.08] font-bold text-slate-950 tracking-[-0.03em] mb-5 text-balance">
            Built on Sovereign Licensing.{" "}
            <span className="text-cyan-700">
              Engineered for Institutional Scale.
            </span>
          </h2>

          <p className="font-sans text-[16px] sm:text-[18.5px] text-slate-700 leading-[1.68] max-w-3xl mx-auto font-medium text-balance">
            Unlike uncertified boutique vendors, Net Bangla Limited delivers bank-grade contact centers, financial BPO, and enterprise IT engineering—governed by official BTRC licensing, BACCO/BASIS accreditation, 400+ active workstations, and guaranteed 99.8% SLAs.
          </p>
        </div>

        {/* 2. PRIMARY MASTER BENTO: The Operational Engine + Sovereign Governance Shield */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-10 sm:mb-14 items-stretch">

          {/* Card A (7 Columns): Authentic 400+ Seat Operations Hub Visual */}
          <div className="lg:col-span-7 relative rounded-[28px] sm:rounded-[36px] overflow-hidden border border-[#e2e0d8] hover:border-cyan-500/40 shadow-[0_16px_45px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_55px_rgba(15,23,42,0.14),0_6px_20px_rgba(6,182,212,0.1)] hover:-translate-y-1 min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] bg-slate-900 group flex flex-col justify-end p-6 sm:p-8 transition-[transform,box-shadow,border-color] duration-300">
            <Image
              src="/why-choose-us/team-collaboration.jpg"
              alt="Net Bangla professional operations leadership and contact center specialists in Dhaka"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-center filter brightness-[0.72] contrast-[1.08] group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
            {/* Cinematic Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/45 to-transparent pointer-events-none" />

            {/* Operational Flight Specs HUD Overlay */}
            <div className="relative z-10 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/20 group-hover:border-cyan-400/40 text-white text-xs font-semibold mb-3 transition-colors duration-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                <span>Dhaka HQ Operations Center &bull; 24/7/365 Live Shift</span>
              </div>
              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug mb-2 group-hover:text-cyan-50 transition-colors duration-200">
                400+ Production Workstation Facility in Aftabnagar, Dhaka
              </h3>
              <p className="text-sm sm:text-[14.5px] text-slate-200 leading-relaxed font-normal">
                Equipped with dual-redundant submarine fiber optic backbones, online UPS + diesel generator power backup, carrier-grade E1/SIP voice trunks, and dedicated supervisory pods.
              </p>
            </div>
          </div>

          {/* Card B (5 Columns): Sovereign Institutional Governance & Legal Assurance */}
          <div className="lg:col-span-5 rounded-[28px] sm:rounded-[36px] bg-white border border-[#e2e0d8] hover:border-cyan-300 shadow-[0_16px_45px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_55px_rgba(15,23,42,0.08),0_8px_24px_rgba(6,182,212,0.08)] hover:-translate-y-1 p-6 sm:p-8 flex flex-col justify-between relative group transition-[transform,box-shadow,border-color] duration-300">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-50 group-hover:bg-cyan-100/70 border border-cyan-200/90 group-hover:border-cyan-300 text-cyan-900 text-xs font-semibold mb-5 transition-[background-color,border-color] duration-200">
                <Award className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
                <span>Institutional Governance Moat</span>
              </div>

              <h3 className="font-sans text-2xl sm:text-[26px] font-bold text-slate-950 leading-[1.25] tracking-tight mb-4">
                Regulatory Compliance, Zero-Trust NDA &amp; Bank-Grade Security
              </h3>

              <p className="font-sans text-sm sm:text-[14.5px] leading-[1.7] text-slate-600 mb-6 font-normal">
                Enterprise outsourcing requires ironclad legal legitimacy. Net Bangla operates under official government regulatory mandates, providing full audit compliance for central banks, telecoms, and multinational corporations.
              </p>

              {/* Verified Accreditations Roster */}
              <div className="space-y-3 mb-6 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-bold text-slate-950">BTRC Licensed Telecom/BPO Operator</span>
                    <span className="block text-slate-500 text-[11.5px]">Official license authorizing legal carrier-grade voice operations</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-bold text-slate-950">BASIS &amp; BACCO Apex Association Member</span>
                    <span className="block text-slate-500 text-[11.5px]">Governed by national ITES and contact center industry codes</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-bold text-slate-950">Bank-Grade ISO 9001 &amp; ISO 27001 Aligned</span>
                    <span className="block text-slate-500 text-[11.5px]">Rigorous quality management &amp; Zero-Trust info-security protocols</span>
                  </div>
                </div>
              </div>
            </div>

            {/* High-Conversion Engagement Row */}
            <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Primary Action: Executive Obsidian Glass Button with Luminous Sheen Beam */}
              <button
                type="button"
                onClick={(e) => openEnquiry("Strategic Outsourcing Consultation", e.currentTarget)}
                aria-haspopup="dialog"
                className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-slate-950 hover:bg-slate-900 text-white font-sans text-sm font-semibold tracking-wide border border-slate-800 hover:border-cyan-400/50 shadow-[0_4px_16px_rgba(15,23,42,0.25)] hover:shadow-[0_8px_25px_rgba(8,145,178,0.3),0_2px_8px_rgba(0,0,0,0.15)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer whitespace-nowrap"
              >
                {/* Slanted Internal Luminous Sheen Beam */}
                <div
                  className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-[250%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                  aria-hidden="true"
                />
                <span className="relative z-10">Schedule a Meeting with Us</span>
                <ArrowUpRight className="relative z-10 w-4 h-4 text-cyan-300 group-hover/btn:text-cyan-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200 shrink-0" aria-hidden="true" />
              </button>

              {/* Secondary Action: Direct Phone Hotline Capsule */}
              <a
                href="tel:+8801970711632"
                className="group/tel inline-flex items-center justify-center gap-2.5 px-4.5 py-3 rounded-full bg-slate-50 hover:bg-cyan-50/70 border border-slate-200 hover:border-cyan-300 hover:shadow-2xs active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer"
                aria-label="Direct line: +88 01970 711632"
              >
                <div className="w-7 h-7 rounded-full bg-cyan-100/90 group-hover/tel:bg-cyan-600 text-cyan-800 group-hover/tel:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div className="text-left font-mono text-xs font-bold text-slate-900 group-hover/tel:text-cyan-950 transition-colors duration-200 whitespace-nowrap">
                  +88 01970 711632
                </div>
              </a>
            </div>

          </div>

        </div>

        {/* 3. THE 4 ARCHITECTURAL DELIVERY PILLARS (Bespoke Bento Architecture) */}
        <div className="mb-14 sm:mb-20">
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
              className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-slate-800 hover:text-cyan-950 px-4 py-2.5 rounded-full bg-white hover:bg-cyan-50/60 border border-[#e2e0d8] hover:border-cyan-400 shadow-2xs hover:shadow-xs active:scale-[0.98] transition-[background-color,border-color,box-shadow,color,transform] duration-200 group"
            >
              <span>Explore Interactive Catalog</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-cyan-700 group-hover:text-cyan-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[transform,color] duration-200" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {architecturalModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.id}
                  className="rounded-[28px] sm:rounded-[32px] bg-white border border-[#e2e0d8] hover:border-cyan-400/60 shadow-[0_12px_35px_rgba(0,0,0,0.04)] hover:shadow-[0_22px_50px_rgba(8,145,178,0.09),0_6px_18px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 p-6 sm:p-8 flex flex-col justify-between group transition-[transform,border-color,box-shadow] duration-300 relative overflow-hidden"
                >
                  <div>
                    {/* Module Top Bar */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-cyan-50/90 group-hover:bg-cyan-600 border border-cyan-100/90 group-hover:border-cyan-600 flex items-center justify-center text-cyan-800 group-hover:text-white shrink-0 shadow-2xs transition-[background-color,border-color,color] duration-300">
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

                      <span className="px-2.5 py-1 rounded-full bg-slate-100/90 group-hover:bg-cyan-50/90 border border-slate-200/80 group-hover:border-cyan-200 text-slate-700 group-hover:text-cyan-900 text-[11px] font-mono font-medium transition-[background-color,border-color,color] duration-200">
                        {mod.badge}
                      </span>
                    </div>

                    <h4 className="font-sans text-xl sm:text-[22px] font-bold text-slate-950 group-hover:text-slate-900 tracking-tight leading-snug mb-2 transition-colors duration-200">
                      {mod.title}
                    </h4>
                    <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed mb-5">
                      {mod.description}
                    </p>

                    {/* Delivery Capabilities Checklist */}
                    <div className="space-y-2 pt-4 border-t border-slate-100 mb-6">
                      {mod.capabilities.map((cap) => (
                        <div key={cap} className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 group-hover:bg-cyan-500 group-hover:scale-110 shrink-0 transition-[background-color,transform] duration-200" aria-hidden="true" />
                          <span className="font-medium">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Module Footer Link */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <Link
                      href={mod.href}
                      className="inline-flex items-center gap-1.5 font-semibold text-cyan-700 group-hover:text-cyan-900 group/link transition-colors duration-200"
                    >
                      <span>Explore domain specifications</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-cyan-600 group-hover:text-cyan-800 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-[transform,color] duration-200" />
                    </Link>
                    <span className="text-slate-400 group-hover:text-slate-600 font-mono text-[11px] transition-colors duration-200">SLA Committed</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. REGULATED & ENTERPRISE MARKET SECTORS (Sovereign Ecosystem Bar) */}
        <div className="rounded-[28px] sm:rounded-[36px] bg-white border border-[#e2e0d8] hover:border-cyan-200/80 shadow-[0_14px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_45px_rgba(8,145,178,0.06)] p-6 sm:p-10 transition-[border-color,box-shadow] duration-300">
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
              15+ years proven operational execution across mission-critical, regulated government, and high-volume commercial markets.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {enterpriseSectors.map((sector) => {
              const SectorIcon = sector.icon;
              return (
                <div
                  key={sector.name}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/70 hover:border-cyan-300 hover:shadow-[0_8px_20px_rgba(8,145,178,0.08),0_2px_6px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 group cursor-default transition-[transform,background-color,border-color,box-shadow] duration-200"
                >
                  <div className="w-8 h-8 rounded-xl bg-white group-hover:bg-cyan-600 border border-slate-200 group-hover:border-cyan-600 flex items-center justify-center text-cyan-800 group-hover:text-white shrink-0 transition-[background-color,border-color,color] duration-200 shadow-2xs">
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
