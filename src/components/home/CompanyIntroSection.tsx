"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Phone,
  ShieldCheck,
  Headphones,
  Calculator,
  BarChart3,
  Megaphone,
  Cpu,
  PhoneCall,
  Landmark,
  Building2,
  Radio,
  HeartPulse,
  ShoppingBag,
  Globe2,
  Sparkles,
  Layers,
  Code2,
  Award,
  CheckCircle2,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

export const CompanyIntroSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  // Core Service Capabilities linked directly to the interactive services catalog
  const capabilities = [
    {
      id: "bpo",
      title: "BPO & Contact Center",
      subtitle: "Omnichannel 24/7 CRM & CX",
      href: "/#services",
      icon: Headphones,
    },
    {
      id: "fa",
      title: "Finance & Accounting BPO",
      subtitle: "General Ledger, AP/AR & Payroll",
      href: "/#services",
      icon: Calculator,
    },
    {
      id: "tele",
      title: "Telemarketing & Sales",
      subtitle: "Inbound/Outbound Lead Velocity",
      href: "/#services",
      icon: PhoneCall,
    },
    {
      id: "digital",
      title: "Digital Marketing",
      subtitle: "B2B Acquisition & Brand Reach",
      href: "/#services",
      icon: Megaphone,
    },
    {
      id: "analytics",
      title: "Data Analysis & AI",
      subtitle: "BI Dashboards & Predictive Models",
      href: "/#services",
      icon: BarChart3,
    },
    {
      id: "ites",
      title: "IT Enabled Services (ITES)",
      subtitle: "Cloud, Infrastructure & Support",
      href: "/#services",
      icon: Cpu,
    },
    {
      id: "software",
      title: "Software & Web Engineering",
      subtitle: "Full Stack, Cloud & UI/UX Design",
      href: "/#services",
      icon: Code2,
    },
    {
      id: "backoffice",
      title: "Back Office & Data Processing",
      subtitle: "Workflow Automation & AI Ops",
      href: "/#services",
      icon: Layers,
    },
  ];

  // Regulated & Enterprise Industry Sectors linked directly to Sectors Section
  const sectors = [
    { name: "Government & Public", icon: Landmark, href: "/#sectors" },
    { name: "Banking & Finance", icon: Building2, href: "/#sectors" },
    { name: "Telecom & Networks", icon: Radio, href: "/#sectors" },
    { name: "Healthcare & Pharma", icon: HeartPulse, href: "/#sectors" },
    { name: "e-Commerce & FMCG", icon: ShoppingBag, href: "/#sectors" },
    { name: "Law Enforcement", icon: ShieldCheck, href: "/#sectors" },
    { name: "Education & NGOs", icon: Globe2, href: "/#sectors" },
    { name: "Tourism & Hospitality", icon: Sparkles, href: "/#sectors" },
  ];

  return (
    <section
      id="why-choose-us"
      className="py-16 sm:py-24 lg:py-28 bg-[#faf9f5] border-b border-[#e8e7e1]"
      aria-label="Why Choose Net Bangla Limited"
    >
      <div className="site-wrap">
        {/* Section Header: Architectural Eyebrow + Impactful Title */}
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-900 font-sans text-xs tracking-wider font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
            <span>Why Choose Us &bull; Strategic Outsourcing Architecture</span>
          </div>

          {/* Crisp, Solid High-Contrast Headline (Zero Gradient Text Slop) */}
          <h2 className="font-sans text-[30px] sm:text-[42px] md:text-[48px] leading-[1.15] font-bold text-slate-950 tracking-[-0.03em] mb-5 text-balance">
            Engineered for Scale,{" "}
            <span className="text-cyan-700">
              Governed by Institutional Standards
            </span>
          </h2>

          {/* Grounded Institutional Narrative */}
          <p className="font-sans text-[16px] sm:text-[18px] text-slate-700 leading-[1.65] max-w-3xl mx-auto font-medium text-balance">
            With 15 continuous years of operational excellence, BTRC telecom licensing, and BACCO/BASIS governance, Net Bangla Limited partners with enterprise leaders to scale customer operations, IT infrastructure, and back-office workflows with zero-downtime reliability.
          </p>
        </div>

        {/* 1. PRIMARY BENTO ROW: Team Operations Showcase + Executive Credibility Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 mb-6 sm:mb-8 items-stretch">
          {/* Bento Cell 1 (6 Cols Desktop, 1 Col Tablet): Authentic Operations Photography */}
          <div className="md:col-span-1 lg:col-span-6 relative rounded-[28px] sm:rounded-[36px] overflow-hidden border border-slate-200/90 shadow-[0_16px_45px_rgba(0,0,0,0.06)] min-h-[320px] sm:min-h-[400px] lg:min-h-[440px] bg-slate-100 group">
            <Image
              src="/why-choose-us/team-collaboration.jpg"
              alt="Net Bangla Collaborative Operations Team"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
            />
            {/* Subtle natural vignette for gentle contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />

            {/* Clean, authentic caption badge */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-white text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                <span>Dhaka Operations Center &bull; 24/7 Live</span>
              </div>
            </div>
          </div>

          {/* Bento Cell 2 (6 Cols Desktop, 1 Col Tablet): Strategic Partnership Executive Engagement Card */}
          <div className="md:col-span-1 lg:col-span-6 rounded-[28px] sm:rounded-[36px] bg-white border border-slate-200/90 shadow-[0_16px_45px_rgba(0,0,0,0.06)] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            {/* Ambient decorative watermarks */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-cyan-100/30 via-slate-50/20 to-transparent rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-800 text-xs font-semibold mb-4">
                <Award className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
                <span>Institutional Governance &amp; SLA Compliance</span>
              </div>

              <h3 className="font-sans text-[22px] sm:text-[26px] font-bold text-slate-950 leading-[1.25] tracking-tight mb-4">
                Tailored Solutions Engineered to Elevate Efficiency &amp; Drive Success
              </h3>

              <p className="font-sans text-sm sm:text-[14.5px] leading-[1.7] text-slate-600 mb-6">
                Operating as a licensed BPO and ITES provider, Net Bangla connects domain-certified talent pods with enterprise-grade contact center infrastructure, omnichannel telephony trunks, and rigorous SLA supervision for government, financial, and multinational enterprises.
              </p>

              {/* Verified Institutional Credential Strip */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-6 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" aria-hidden="true" />
                  <span>15+ Years Continuous Service</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" aria-hidden="true" />
                  <span>BTRC Licensed Telecom/BPO</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" aria-hidden="true" />
                  <span>BASIS &amp; BACCO Apex Member</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" aria-hidden="true" />
                  <span>Bank-Grade ISO Standards</span>
                </div>
              </div>
            </div>

            {/* High-Conversion Actions: Focused Primary CTA & 24/7 Hotline Widget */}
            <div className="relative z-10 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              {/* Executive Primary Action Button */}
              <button
                type="button"
                onClick={(e) => openEnquiry("Strategic Outsourcing Consultation", e.currentTarget)}
                aria-haspopup="dialog"
                className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-slate-950 hover:bg-cyan-700 text-white font-sans text-sm font-semibold tracking-wide shadow-md hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[background-color,box-shadow,transform] duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Schedule a Meeting with Us</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" aria-hidden="true" />
              </button>

              {/* Direct Telephone Line Widget */}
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
        </div>

        {/* 2. SECONDARY BENTO ROW: Semantic Linked Capabilities + Semantic Linked Sectors */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Capabilities Deck (7 Cols Desktop, 12 Cols Mobile/Tablet): Semantic Navigation Cards */}
          <div className="lg:col-span-7 rounded-[28px] sm:rounded-[36px] bg-white border border-slate-200/90 shadow-[0_16px_45px_rgba(0,0,0,0.06)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-wider text-cyan-800 font-semibold block">
                  Explore Specialized Portfolio
                </span>
                <Link
                  href="/#services"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 hover:text-cyan-900 px-3 py-1 rounded-full bg-slate-100 hover:bg-cyan-50 border border-slate-200/70 hover:border-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-colors duration-200 cursor-pointer group"
                >
                  <span>View All 12 Services</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-cyan-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" aria-hidden="true" />
                </Link>
              </div>
              <h4 className="font-sans text-[20px] sm:text-[22px] font-bold text-slate-950 tracking-tight mb-2">
                Core Service Capabilities
              </h4>
              <p className="font-sans text-xs sm:text-sm text-slate-600 mb-5">
                Specialized BPO operations, digital engineering, data intelligence, and enterprise IT.
              </p>

              {/* Grid of Semantic Service Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {capabilities.map((cap) => {
                  const IconComponent = cap.icon;
                  return (
                    <Link
                      key={cap.id}
                      href={cap.href}
                      className="group/card relative p-3 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-cyan-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[box-shadow,border-color,background-color] duration-200 block text-left w-full cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-cyan-50 border border-cyan-200/60 text-cyan-700 group-hover/card:bg-cyan-600 group-hover/card:text-white transition-colors duration-200 shrink-0">
                            <IconComponent className="w-4.5 h-4.5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-sans text-xs sm:text-[13px] font-bold text-slate-900 group-hover/card:text-cyan-800 transition-colors truncate">
                              {cap.title}
                            </div>
                            <div className="font-sans text-xs text-slate-600 truncate">
                              {cap.subtitle}
                            </div>
                          </div>
                        </div>

                        {/* Semantic Micro Link Arrow Indicator */}
                        <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-400 group-hover/card:bg-cyan-600 group-hover/card:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-transform duration-200" aria-hidden="true" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <button
                type="button"
                onClick={(e) => openEnquiry("Custom Enterprise SLA Consultation", e.currentTarget)}
                aria-haspopup="dialog"
                className="inline-flex items-center gap-1.5 text-cyan-700 hover:text-cyan-900 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 rounded transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
                <span>Custom Enterprise SLA &rarr;</span>
              </button>
              <span>100% SLA Guarantee &bull; ISO Tier</span>
            </div>
          </div>

          {/* Sectors Served (5 Cols Desktop, 12 Cols Mobile/Tablet): Semantic Navigation Cards */}
          <div className="lg:col-span-5 rounded-[28px] sm:rounded-[36px] bg-white border border-slate-200/90 shadow-[0_16px_45px_rgba(0,0,0,0.06)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-wider text-cyan-800 font-semibold block">
                  Regulated &amp; Commercial Markets
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">
                  12+ Industries
                </span>
              </div>
              <h4 className="font-sans text-[20px] sm:text-[22px] font-bold text-slate-950 tracking-tight mb-2">
                Sectors We Empower
              </h4>
              <p className="font-sans text-xs sm:text-sm text-slate-600 mb-5">
                Cross-industry capability proven across high-regulation and enterprise markets.
              </p>

              {/* Grid of Semantic Sector Navigation Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {sectors.map((sector) => {
                  const SectorIcon = sector.icon;
                  return (
                    <Link
                      key={sector.name}
                      href={sector.href}
                      className="group/sec flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-slate-50/80 hover:bg-white border border-slate-200/80 hover:border-cyan-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[box-shadow,border-color,background-color] duration-200 text-left w-full cursor-pointer"
                      title={`Explore Net Bangla services for ${sector.name}`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 group-hover/sec:border-cyan-300 group-hover/sec:bg-cyan-600 group-hover/sec:text-white text-slate-700 flex items-center justify-center shrink-0 transition-colors duration-200">
                          <SectorIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                        <span className="font-sans text-xs font-semibold text-slate-800 group-hover/sec:text-cyan-950 truncate transition-colors">
                          {sector.name}
                        </span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover/sec:text-cyan-700 group-hover/sec:translate-x-0.5 group-hover/sec:-translate-y-0.5 transition-transform duration-200 shrink-0" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <button
                type="button"
                onClick={(e) => openEnquiry("Regulated Industry Sector Consultation", e.currentTarget)}
                aria-haspopup="dialog"
                className="inline-flex items-center gap-1.5 text-cyan-700 hover:text-cyan-900 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 rounded transition-colors cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
                <span>Sector Consultation &rarr;</span>
              </button>
              <span>+ Law, FMCG &amp; NGOs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
