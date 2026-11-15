"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Phone,
  Headphones,
  TrendingUp,
  Search,
  Megaphone,
  Database,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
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
  description: string;
  icon: LucideIcon;
  anchor: string;
  services: { title: string; href: string }[];
}

export const MEGA_MENU_TAXONOMY: MegaMenuColumn[] = [
  {
    id: "contact-center-services",
    title: "Contact Center & CX",
    description: "24/7 omnichannel customer care, helpdesk & support operations.",
    icon: Headphones,
    anchor: "/#capability-operations",
    services: [
      { title: "Inbound Call Services", href: "/#capability-operations" },
      { title: "Outbound Telemarketing", href: "/#capability-operations" },
      { title: "Live Chat & Email Support", href: "/#capability-operations" },
      { title: "Multilingual Customer Care", href: "/#capability-operations" },
      { title: "Contact Center Technology", href: "/#capability-operations" },
    ],
  },
  {
    id: "lead-generation",
    title: "B2B & B2C Lead Gen",
    description: "Prospect research, verified list building & sales pipeline growth.",
    icon: TrendingUp,
    anchor: "/#capability-growth",
    services: [
      { title: "Targeted Web Research", href: "/#capability-growth" },
      { title: "Email List Building", href: "/#capability-growth" },
      { title: "Email Outreach Marketing", href: "/#capability-growth" },
      { title: "Content Management", href: "/#capability-growth" },
      { title: "CRM & Pipeline CX", href: "/#capability-growth" },
    ],
  },
  {
    id: "seo-optimization",
    title: "SEO & Search Growth",
    description: "Technical SEO audits, keyword research & organic search rank.",
    icon: Search,
    anchor: "/#capability-engineering",
    services: [
      { title: "SEO Audits & Reporting", href: "/#capability-engineering" },
      { title: "Keyword Research & Analysis", href: "/#capability-engineering" },
      { title: "Competitor Market Analysis", href: "/#capability-engineering" },
      { title: "On-Page & Technical SEO", href: "/#capability-engineering" },
      { title: "Off-Page & Authority Building", href: "/#capability-engineering" },
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description: "Omnichannel campaigns, social media management & brand growth.",
    icon: Megaphone,
    anchor: "/#capability-growth",
    services: [
      { title: "Strategic Marketing Campaigns", href: "/#capability-growth" },
      { title: "Social Media Management", href: "/#capability-growth" },
      { title: "Audience Segmentation", href: "/#capability-growth" },
      { title: "Content Creation & Marketing", href: "/#capability-growth" },
      { title: "Comprehensive Analytics", href: "/#capability-growth" },
    ],
  },
  {
    id: "data-processing",
    title: "Back Office & Data Ops",
    description: "Accurate data processing, BI dashboards & accounting support.",
    icon: Database,
    anchor: "/#capability-ai",
    services: [
      { title: "Data Processing & Entry", href: "/#capability-ai" },
      { title: "BI Analytics & Dashboards", href: "/#capability-ai" },
      { title: "Data Visualization Services", href: "/#capability-ai" },
      { title: "Data Analysis & Cleansing", href: "/#capability-ai" },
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
  const menuRef = useRef<HTMLDivElement>(null);
  const [isRendered, setIsRendered] = useState(isOpen);
  const isFirstMountRef = useRef(true);

  // Controlled GSAP entrance & exit animation
  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Initial mount: set state without triggering animation
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      if (!isOpen) {
        gsap.set(el, { opacity: 0, y: 8, visibility: "hidden", pointerEvents: "none" });
        setIsRendered(false);
        return;
      }
    }

    if (isOpen) {
      setIsRendered(true);

      // Kill any running exit tweens on rapid open
      gsap.killTweensOf(el);
      gsap.killTweensOf(".mega-card-item");

      if (prefersReducedMotion) {
        gsap.set(el, { opacity: 1, y: 0, visibility: "visible", pointerEvents: "auto" });
        return;
      }

      // Immediately make visible and enable pointer interaction
      gsap.set(el, { opacity: 0, y: 8, visibility: "visible", pointerEvents: "auto" });

      const tl = gsap.timeline();
      // 1. Panel entrance around 220ms
      tl.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.22,
        ease: "power2.out",
      });

      // 2. Service cards stagger reveal
      tl.fromTo(
        ".mega-card-item",
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          stagger: 0.025,
          ease: "power2.out",
        },
        "-=0.14"
      );
    } else {
      // Immediately make inert and disable pointer interaction during exit
      gsap.set(el, { pointerEvents: "none" });

      if (prefersReducedMotion) {
        gsap.set(el, { opacity: 0, visibility: "hidden" });
        setIsRendered(false);
        return;
      }

      // Clean exit around 150ms
      gsap.killTweensOf(el);
      gsap.killTweensOf(".mega-card-item");

      gsap.to(el, {
        opacity: 0,
        y: 6,
        duration: 0.15,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(el, { visibility: "hidden" });
          setIsRendered(false);
        },
      });
    }
  }, [isOpen]);

  const handleConsultationClick = (title: string, e: React.MouseEvent<HTMLButtonElement>) => {
    openEnquiry(title, e.currentTarget);
    onClose();
  };

  return (
    <div
      ref={menuRef}
      id="services-menu"
      role="region"
      aria-label="Services Navigation"
      aria-hidden={!isOpen}
      inert={!isOpen}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ visibility: isRendered || isOpen ? "visible" : "hidden" }}
      className="pointer-events-auto absolute top-full left-3 right-3 sm:left-6 sm:right-6 lg:left-8 lg:right-8 mt-2 max-w-[1380px] mx-auto bg-[#06152b]/95 backdrop-blur-xl border border-slate-700/60 rounded-[20px] shadow-[0_24px_60px_rgba(0,0,0,0.85)] z-50 text-slate-100 overflow-hidden will-change-[transform,opacity]"
    >
      {/* 1. Header Bar: Refined, authentic title without AI telemetry */}
      <div className="flex items-center justify-between px-6 sm:px-8 py-3.5 bg-[#030d1c]/90 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <span
            className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.6)]"
            aria-hidden="true"
          />
          <span className="font-sans text-[13px] font-bold text-white tracking-wide">
            Services &amp; Solutions
          </span>
          <span className="text-slate-600 hidden md:inline">•</span>
          <span className="text-slate-400 text-xs hidden md:inline font-normal">
            BPO, customer experience and digital growth solutions tailored for your business
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
          <span>Direct Desk:</span>
          <a
            href="tel:+8801970711632"
            className="text-cyan-400 hover:text-cyan-300 font-mono font-medium transition-colors"
          >
            +880 1970 711632
          </a>
        </div>
      </div>

      {/* 2. Main 5-Card Grid: Distinct interactive service cards */}
      <div className="p-4 sm:p-5 lg:p-6 bg-[#06152b]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {MEGA_MENU_TAXONOMY.map((col) => {
            const Icon = col.icon;
            return (
              <div
                key={col.id}
                className="mega-card-item group/card flex flex-col justify-between rounded-xl p-4 bg-[#0a1c35]/50 hover:bg-[#0e2444]/80 border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-200"
              >
                <div>
                  {/* Category Title & Icon */}
                  <div className="flex items-start gap-2.5 mb-2">
                    <span className="w-7 h-7 rounded-lg bg-cyan-950/70 border border-cyan-800/40 text-cyan-400 group-hover/card:bg-cyan-500/15 group-hover/card:text-cyan-300 group-hover/card:border-cyan-400/50 flex items-center justify-center flex-shrink-0 transition-colors mt-0.5">
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <h3 className="font-sans font-bold text-[13.5px] text-white group-hover/card:text-cyan-300 transition-colors leading-tight">
                      {col.title}
                    </h3>
                  </div>

                  {/* 1-Line Description */}
                  <p className="text-[11.5px] text-slate-400 leading-snug mb-3">
                    {col.description}
                  </p>

                  {/* Curated Service Sub-links */}
                  <ul className="space-y-1.5 pt-2.5 border-t border-slate-800/60">
                    {col.services.map((svc) => (
                      <li key={svc.title}>
                        <Link
                          href={svc.href}
                          onClick={onClose}
                          className="group/link flex items-center justify-between text-[12px] text-slate-300 hover:text-white transition-colors duration-150 py-0.5 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                        >
                          <span className="group-hover/link:translate-x-0.5 transition-transform duration-150 leading-snug">
                            {svc.title}
                          </span>
                          <span className="opacity-0 group-hover/link:opacity-100 text-cyan-400 transition-opacity text-xs pr-0.5" aria-hidden="true">
                            ›
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action */}
                <div className="pt-3 mt-3 border-t border-slate-800/60">
                  <Link
                    href={col.anchor}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-cyan-400 group-hover/card:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
                  >
                    <span>View solutions</span>
                    <ArrowRight className="w-3 h-3 group-hover/card:translate-x-1 transition-transform duration-150" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Refined Bottom Bar: Human assistance without unsupported claims */}
      <div className="bg-[#030d1c]/90 px-6 sm:px-8 py-3.5 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-300 text-center sm:text-left">
          <span className="text-slate-400">Need a custom engagement model?</span>
          <span className="text-slate-200 font-medium hidden md:inline">
            We configure dedicated pods and tailored SLAs for your operational requirements.
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => handleConsultationClick("Enterprise Solutions Consultation", e)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-sans text-xs font-semibold transition-all duration-150 cursor-pointer shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b]"
        >
          <span>Schedule a Consultation</span>
          <ArrowRight className="w-3.5 h-3.5 text-blue-100 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
