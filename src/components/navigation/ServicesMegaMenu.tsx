"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Phone, Calendar, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

interface ServicesMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export interface MegaMenuColumn {
  id: string;
  title: string;
  badge?: string;
  anchor: string;
  services: { title: string; href: string }[];
}

export const MEGA_MENU_TAXONOMY: MegaMenuColumn[] = [
  {
    id: "contact-center-services",
    title: "CONTACT CENTER SERVICES",
    badge: "24/7/365",
    anchor: "/#capability-operations",
    services: [
      { title: "Inbound Call Service", href: "/#capability-operations" },
      { title: "Outbound Call Service", href: "/#capability-operations" },
      { title: "Live Chat and Email Support", href: "/#capability-operations" },
      { title: "Multilingual Support Options", href: "/#capability-operations" },
      { title: "Contact Center Software", href: "/#capability-operations" },
    ],
  },
  {
    id: "lead-generation",
    title: "B2B & B2C LEAD GENERATION",
    badge: "Growth",
    anchor: "/#capability-growth",
    services: [
      { title: "Web Research", href: "/#capability-growth" },
      { title: "Email List Building", href: "/#capability-growth" },
      { title: "Email Marketing", href: "/#capability-growth" },
      { title: "Content Management", href: "/#capability-growth" },
      { title: "CRM / CX", href: "/#capability-growth" },
      { title: "AI Based Lead Gen", href: "/#capability-growth" },
    ],
  },
  {
    id: "seo-optimization",
    title: "SEARCH ENGINE OPTIMIZATION (SEO)",
    badge: "Organic",
    anchor: "/#capability-engineering",
    services: [
      { title: "SEO Audits and Reporting", href: "/#capability-engineering" },
      { title: "Keyword Research and Analysis", href: "/#capability-engineering" },
      { title: "Competitor Analysis", href: "/#capability-engineering" },
      { title: "On Page SEO", href: "/#capability-engineering" },
      { title: "Off Page SEO", href: "/#capability-engineering" },
      { title: "AI Voice & Video SEO", href: "/#capability-engineering" },
    ],
  },
  {
    id: "digital-marketing",
    title: "DIGITAL MARKETING",
    badge: "Full-Funnel",
    anchor: "/#capability-growth",
    services: [
      { title: "Digital Marketing solution", href: "/#capability-growth" },
      { title: "Social Media Management", href: "/#capability-growth" },
      { title: "Audience Research & Segmentation", href: "/#capability-growth" },
      { title: "Content Creation & Marketing", href: "/#capability-growth" },
      { title: "Advertising & Campaign Management", href: "/#capability-growth" },
      { title: "Comprehensive Analytics", href: "/#capability-growth" },
    ],
  },
  {
    id: "data-processing",
    title: "DATA PROCESSING & BACK OFFICE SUPPORT",
    badge: "Enterprise",
    anchor: "/#capability-ai",
    services: [
      { title: "Data Visualization Consulting Services", href: "/#capability-ai" },
      { title: "Data Processing", href: "/#capability-ai" },
      { title: "Analytics Services & Business Intelligence (BI)", href: "/#capability-ai" },
      { title: "Data Entry", href: "/#capability-ai" },
      { title: "Data Analysis & Visualize", href: "/#capability-ai" },
      { title: "Finance & Accounting (F&A)", href: "/#capability-ai" },
    ],
  },
];

export const ServicesMegaMenu: React.FC<ServicesMegaMenuProps> = ({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}) => {
  const { openEnquiry } = useEnquiry();

  const handleConsultationClick = (title: string, e: React.MouseEvent<HTMLButtonElement>) => {
    openEnquiry(title, e.currentTarget);
    onClose();
  };

  return (
    <div
      id="services-menu"
      role="region"
      aria-label="Services Navigation"
      aria-hidden={!isOpen}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`pointer-events-auto absolute top-full left-3 right-3 sm:left-6 sm:right-6 lg:left-8 lg:right-8 mt-2.5 max-w-[1360px] mx-auto bg-[#051326]/98 backdrop-blur-3xl border border-slate-700/80 rounded-2xl sm:rounded-3xl shadow-[0_35px_90px_rgba(2,9,20,0.95),0_0_60px_rgba(6,182,212,0.12),inset_0_1px_0_rgba(255,255,255,0.18)] z-50 text-slate-100 overflow-hidden before:absolute before:-top-3 before:left-0 before:right-0 before:h-3 before:content-[''] transition-[opacity,transform,visibility] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpen
          ? "opacity-100 translate-y-0 scale-100 visible pointer-events-auto"
          : "opacity-0 -translate-y-3 scale-[0.985] invisible pointer-events-none"
      }`}
    >
      {/* 1. Header Bar: Enterprise Context & Live Telemetry */}
      <div className="flex items-center justify-between px-6 sm:px-8 py-3 bg-slate-950/80 border-b border-slate-800/80 text-[11.5px] font-mono">
        <div className="flex items-center gap-2 text-slate-300">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
          <span className="font-semibold text-white tracking-wider uppercase">
            Net Bangla Enterprise Capability Portfolio
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-slate-400">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Dhaka HQ 24/7 Shift Active
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-300">99.8% SLA Guaranteed</span>
          <span className="text-slate-600">•</span>
          <span className="text-cyan-300">BTRC Licensed Telecom/BPO</span>
        </div>
      </div>

      {/* 2. Main 5-Column Grid (Direct representation of official capability taxonomy) */}
      <div className="p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5 divide-y sm:divide-y-0 lg:divide-x divide-slate-800/80">
          {MEGA_MENU_TAXONOMY.map((col, idx) => (
            <div
              key={col.id}
              className={`flex flex-col justify-between ${idx > 0 ? "lg:pl-5" : ""} ${idx > 0 ? "pt-5 sm:pt-0" : ""}`}
            >
              <div>
                {/* Column Header */}
                <div className="pb-3 mb-3 border-b border-slate-800/80">
                  <h3 className="font-sans font-bold text-[13px] sm:text-[13.5px] text-cyan-400 tracking-tight leading-snug">
                    {col.title}
                  </h3>
                </div>

                {/* Sub-Service Links List */}
                <ul className="space-y-2">
                  {col.services.map((svc) => (
                    <li key={svc.title}>
                      <Link
                        href={svc.href}
                        onClick={onClose}
                        className="group/link flex items-start gap-2 text-[12.5px] sm:text-[13px] text-slate-300 hover:text-white transition-colors duration-150 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-1 focus-visible:ring-offset-[#06152b] rounded-sm"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/40 group-hover/link:bg-cyan-400 group-hover/link:scale-125 transition-[background-color,transform] duration-150 mt-1.5 flex-shrink-0" />
                        <span className="group-hover/link:translate-x-0.5 transition-transform duration-150 leading-snug">
                          {svc.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column Footer Link */}
              <div className="pt-4 mt-4 border-t border-slate-800/60">
                <Link
                  href={col.anchor}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 hover:text-white transition-colors"
                >
                  <span>Explore practice specs</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Executive Bottom Bar: Consultation CTA & Institutional Governance */}
      <div className="bg-slate-950/90 px-6 sm:px-8 py-3.5 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px]">
        <div className="flex items-center gap-3 text-slate-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span className="text-slate-400">
            Net Bangla Limited:
          </span>
          <span className="font-semibold text-white">
            15 Years Continuous Enterprise Operations (Since 2011)
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="tel:+8801970711632"
            className="hidden md:inline-flex items-center gap-1.5 font-mono text-cyan-300 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-cyan-400" />
            <span>Direct Desk: +880 1970 711632</span>
          </a>

          <button
            type="button"
            onClick={(e) => handleConsultationClick("Executive Strategic Consultation", e)}
            className="group relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 active:scale-[0.98] text-slate-950 font-sans text-xs font-bold shadow-[0_0_15px_rgba(6,182,212,0.35)] hover:shadow-[0_0_22px_rgba(6,182,212,0.5)] transition-[transform,background-color,box-shadow] duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b]"
          >
            <Calendar className="w-3.5 h-3.5 text-slate-950" />
            <span>Schedule Scoping Session</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-950 group-hover:translate-x-0.5 transition-transform duration-150" />
          </button>
        </div>
      </div>
    </div>
  );
};
