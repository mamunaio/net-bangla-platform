"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Award,
  Landmark,
  Phone,
  Mail,
  MapPin,
  FileText,
  Lock,
  ArrowUpRight,
  Sparkles,
  Building2,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { GovernanceDialog, GovernanceTab } from "@/components/dialogs/GovernanceDialog";

// Enterprise Social Hubs with authentic default brand hover colors & illuminated glow
const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    brandColorName: "Brand Blue",
    href: "https://www.linkedin.com/company/net-bangla-limited",
    // LinkedIn official brand color: #0A66C2
    hoverClasses:
      "hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:shadow-[0_8px_24px_rgba(10,102,194,0.55)]",
    icon: (
      <svg className="w-4 h-4 fill-current transition-colors duration-200" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    brandColorName: "Meta Blue",
    href: "https://www.facebook.com/netbanglaltd",
    // Facebook official brand color: #1877F2
    hoverClasses:
      "hover:bg-[#1877F2] hover:border-[#1877F2] hover:shadow-[0_8px_24px_rgba(24,119,242,0.55)]",
    icon: (
      <svg className="w-4 h-4 fill-current transition-colors duration-200" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    brandColorName: "X Monochrome",
    href: "https://twitter.com/netbanglaltd",
    // X official brand color: Black with high-contrast white border & glow
    hoverClasses:
      "hover:bg-black hover:border-white/80 hover:shadow-[0_8px_24px_rgba(255,255,255,0.25)]",
    icon: (
      <svg className="w-3.5 h-3.5 fill-current transition-colors duration-200" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    brandColorName: "Sunset Gradient",
    href: "https://instagram.com/netbanglaltd",
    // Instagram official signature sunset radial gradient: #f09433 -> #dc2743 -> #bc1888
    hoverClasses:
      "hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:border-transparent hover:shadow-[0_8px_24px_rgba(220,39,67,0.55)]",
    icon: (
      <svg className="w-4 h-4 fill-none stroke-current stroke-2 transition-colors duration-200" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    brandColorName: "WhatsApp Green",
    href: "https://wa.me/8801970711632",
    // WhatsApp official brand color: #25D366
    hoverClasses:
      "hover:bg-[#25D366] hover:border-[#25D366] hover:shadow-[0_8px_24px_rgba(37,211,102,0.55)]",
    icon: (
      <svg className="w-4 h-4 fill-current transition-colors duration-200" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    brandColorName: "YouTube Red",
    href: "https://www.youtube.com/@netbanglalimited",
    // YouTube official brand color: #FF0000
    hoverClasses:
      "hover:bg-[#FF0000] hover:border-[#FF0000] hover:shadow-[0_8px_24px_rgba(255,0,0,0.55)]",
    icon: (
      <svg className="w-4 h-4 fill-current transition-colors duration-200" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.376.55 9.376.55s7.505 0 9.377-.55a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

// Sovereign Accreditation Partners
const TRUST_PARTNERS = [
  {
    name: "BTRC",
    label: "Licensed Operator",
    icon: Landmark,
    hint: "Official call center & BPO regulatory license",
  },
  {
    name: "BASIS",
    label: "Apex IT Member",
    icon: Building2,
    hint: "Bangladesh Association of Software & Information Services",
  },
  {
    name: "BACCO",
    label: "Apex BPO Member",
    icon: Award,
    hint: "Bangladesh Association of Contact Center & Outsourcing",
  },
];

// Billable BPO & Technology Service Lines
const SERVICE_LINES = [
  "Contact Center Services",
  "B2B & B2C Lead Generation",
  "Search Engine Optimization (SEO)",
  "Digital Marketing",
  "Data Processing & Back Office",
  "Finance & Accounting (F&A) BPO",
];

// Global Operational Hubs
const GLOBAL_HUBS = [
  {
    title: "Dhaka (Global HQ)",
    badge: "Active Operations Hub",
    address: "Level # 02 & 03, House # 07, Road # 11, Block # L, Sector # 03, Aftabnagar, Dhaka-1212, Bangladesh",
    statusColor: "bg-emerald-400",
  },
  {
    title: "Denmark Office",
    badge: "European Liaison",
    address: "Thuresensgade 9 A, 5000 Odense C, Denmark",
    statusColor: "bg-cyan-400",
  },
  {
    title: "Canada Office",
    badge: "North America Desk",
    address: "STYA Consulting Inc., Montreal, QC, Canada",
    statusColor: "bg-blue-400",
  },
];

export const Footer: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  // Governance dialog state
  const [isGovernanceOpen, setIsGovernanceOpen] = useState(false);
  const [governanceTab, setGovernanceTab] = useState<GovernanceTab>("privacy");
  const [invokingElement, setInvokingElement] = useState<HTMLElement | null>(null);

  const handleOpenGovernance = (tab: GovernanceTab, e: React.MouseEvent<HTMLElement>) => {
    setInvokingElement(e.currentTarget);
    setGovernanceTab(tab);
    setIsGovernanceOpen(true);
  };

  // Cursor spotlight tracker for interactive buttons
  const handleButtonPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <>
      <footer
        className="bg-[#000000] text-white pt-16 sm:pt-20 lg:pt-24 pb-0 overflow-hidden relative border-t border-neutral-900"
        aria-label="Net Bangla Limited Global Footer"
      >
        {/* Subtle Ambient Radial Lighting Bloom */}
        <div
          className="pointer-events-none absolute -top-40 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl"
          aria-hidden="true"
        />

        <div className="mx-auto w-full max-w-[1380px] px-3 sm:px-6 lg:px-8 relative z-10">
          {/* =========================================================
              TOP SECTION: BRAND (LEFT) + NAVIGATION MATRIX (RIGHT)
              ========================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pb-16 sm:pb-20">
            {/* LEFT COLUMN: BRAND, HEADLINE, MISSION, ACTION BUTTON, SOCIALS, ACCREDITATIONS (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                {/* Brand Logo Link with Subtle Glow on Focus */}
                <Link
                  href="/"
                  className="inline-block mb-6 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded transition-transform duration-200 hover:scale-[1.02]"
                  aria-label="Net Bangla Limited Home"
                >
                  <div className="relative w-48 sm:w-56 h-11 flex items-center">
                    <Image
                      src="/brand/net-bangla-logo-white.svg"
                      alt="Net Bangla Limited Logo"
                      fill
                      sizes="224px"
                      className="object-contain object-left group-hover:brightness-110 transition-all duration-300"
                    />
                  </div>
                </Link>

                {/* Crisp Enterprise Headline */}
                <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white tracking-tight m-0 mb-4 text-balance">
                  Empowering Business for <br className="hidden sm:inline" />
                  <span className="text-white">Sustained Growth</span>
                </h2>

                {/* Grounded Corporate Mission Statement */}
                <p className="font-sans text-sm sm:text-base leading-relaxed text-neutral-300 max-w-lg mb-6 text-balance">
                  Your Trusted Outsourcing Partner. Delivering omnichannel contact center operations, finance BPO, IT enabled services, and AI automation globally across government, telecom, banking, healthcare, and enterprise sectors.
                </p>

                {/* Primary Executive Consultation Action Button with Signature Cursor Spotlight */}
                <div className="mb-8">
                  <button
                    type="button"
                    onClick={(e) =>
                      openEnquiry("Footer - Strategic Scoping Consultation", e.currentTarget)
                    }
                    onPointerMove={handleButtonPointerMove}
                    aria-haspopup="dialog"
                    className="group/btn relative overflow-hidden inline-flex items-center justify-between gap-3 px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-sans text-xs sm:text-sm font-semibold tracking-wide border border-cyan-400/40 shadow-[0_4px_16px_rgba(6,182,212,0.35)] hover:shadow-[0_12px_32px_rgba(6,182,212,0.55),0_2px_8px_rgba(0,0,0,0.2)] active:scale-[0.98] transition-all duration-300 cursor-pointer w-full sm:w-auto"
                  >
                    {/* Slanted Internal Sheen Beam */}
                    <span
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-750 ease-out bg-gradient-to-r from-transparent via-white/35 to-transparent motion-reduce:hidden"
                      aria-hidden="true"
                    />

                    {/* Cursor Spotlight */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 bg-[radial-gradient(120px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(255,255,255,0.35),transparent_75%)] motion-reduce:hidden"
                    />

                    <div className="flex items-center gap-2.5 relative z-10">
                      <Sparkles className="w-4 h-4 text-cyan-200" aria-hidden="true" />
                      <span className="font-bold">Schedule Scoping Consultation</span>
                    </div>

                    {/* Dedicated Inverted Arrow Tile */}
                    <span
                      aria-hidden="true"
                      className="relative z-10 w-6 h-6 rounded-[6px] bg-cyan-700/80 group-hover/btn:bg-white group-hover/btn:text-cyan-950 border border-cyan-400/40 group-hover/btn:border-white flex items-center justify-center text-white transition-all duration-200 shrink-0 shadow-xs"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </span>
                  </button>
                </div>

                {/* Social Media Row: Official Default Brand Colors Illuminate on Hover */}
                <div className="mb-10">
                  <span className="block font-sans text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-3">
                    Corporate Channels
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {SOCIAL_LINKS.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`${item.name} — ${item.brandColorName}`}
                        aria-label={`${item.name} (opens in a new tab)`}
                        className={`group relative w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:-translate-y-1 active:scale-95 transition-all duration-300 ease-out flex items-center justify-center cursor-pointer shadow-sm ${item.hoverClasses}`}
                      >
                        {item.icon}
                        <span className="sr-only">{item.name} (opens in new tab)</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sovereign Accreditation Cards with Dynamic Hover Elevation */}
              <div className="pt-6 border-t border-neutral-800/80">
                <span className="block font-sans text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-3">
                  Accredited &amp; Licensed Operator
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {TRUST_PARTNERS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.name}
                        title={`${item.name} — ${item.hint}`}
                        onClick={(e) =>
                          openEnquiry(`${item.name} Regulatory Credentials - Enquiry`, e.currentTarget)
                        }
                        className="group/card relative overflow-hidden rounded-xl bg-neutral-900/90 border border-neutral-800 hover:border-cyan-500/60 hover:bg-neutral-850 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(6,182,212,0.18)] transition-all duration-300 p-2.5 flex items-center gap-2.5 cursor-pointer"
                      >
                        {/* Top Accent Beam on Hover */}
                        <div
                          className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 z-10"
                          aria-hidden="true"
                        />

                        <div className="w-8 h-8 rounded-lg bg-cyan-950/70 border border-cyan-800/40 text-cyan-400 group-hover/card:bg-cyan-500 group-hover/card:text-black flex items-center justify-center shrink-0 transition-colors duration-200">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono text-xs font-bold text-white tracking-wider group-hover/card:text-cyan-300 transition-colors block">
                            {item.name}
                          </span>
                          <span className="text-[11px] text-neutral-400 block truncate group-hover/card:text-neutral-300 transition-colors">
                            {item.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMNS: STRUCTURED ENTERPRISE NAVIGATION (7 Cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
              {/* Column 1: SOLUTIONS & SERVICES - INTERACTIVE BUTTONS */}
              <div>
                <h3 className="font-mono text-xs font-bold text-neutral-200 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" aria-hidden="true" />
                  <span>SOLUTIONS</span>
                </h3>

                <div className="mb-6">
                  <span className="block font-mono text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                    BY SERVICE LINE
                  </span>
                  <ul className="space-y-2 list-none p-0 m-0 font-sans text-sm">
                    {SERVICE_LINES.map((service) => (
                      <li key={service}>
                        <button
                          type="button"
                          onClick={(e) => openEnquiry(`${service} - Enquiry`, e.currentTarget)}
                          aria-haspopup="dialog"
                          aria-controls="enquiry-dialog"
                          className="group/item w-full flex items-center justify-between text-left px-3 py-2 rounded-lg bg-neutral-900/40 border border-neutral-800/60 hover:bg-neutral-850 hover:border-cyan-500/50 hover:text-cyan-300 hover:translate-x-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 transition-all duration-200 ease-out cursor-pointer text-xs sm:text-sm text-neutral-300"
                        >
                          <span className="flex items-center gap-2 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 opacity-60 group-hover/item:opacity-100 group-hover/item:scale-125 transition-all" />
                            {service}
                          </span>
                          <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover/item:text-cyan-400 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all shrink-0" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Column 2: RESOURCES & COMPLIANCE */}
              <div>
                <h3 className="font-mono text-xs font-bold text-neutral-200 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" aria-hidden="true" />
                  <span>RESOURCES</span>
                </h3>

                <ul className="space-y-2 list-none p-0 m-0 font-sans text-sm mb-6">
                  <li>
                    <Link
                      href="/about"
                      className="group/link flex items-center justify-between px-3 py-2 rounded-lg bg-neutral-900/30 border border-neutral-800/40 text-neutral-300 hover:text-cyan-300 hover:bg-neutral-850 hover:border-cyan-500/40 hover:translate-x-1 transition-all duration-200 ease-out text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                    >
                      <span>About Us</span>
                      <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover/link:text-cyan-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={(e) => openEnquiry("Contact Advisory - Enquiry", e.currentTarget)}
                      aria-haspopup="dialog"
                      aria-controls="enquiry-dialog"
                      className="group/link w-full flex items-center justify-between text-left px-3 py-2 rounded-lg bg-neutral-900/30 border border-neutral-800/40 text-neutral-300 hover:text-cyan-300 hover:bg-neutral-850 hover:border-cyan-500/40 hover:translate-x-1 transition-all duration-200 ease-out text-xs sm:text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                    >
                      <span>Contact Advisory</span>
                      <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover/link:text-cyan-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
                    </button>
                  </li>
                  <li>
                    <a
                      href="/documents/Business-Profile_Net-Bangla-Limited_2025_GENERAL.pdf"
                      download="Business-Profile_Net-Bangla-Limited_2025_GENERAL.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link flex items-center justify-between px-3 py-2 rounded-lg bg-neutral-900/30 border border-neutral-800/40 text-neutral-300 hover:text-cyan-300 hover:bg-neutral-850 hover:border-cyan-500/40 hover:translate-x-1 transition-all duration-200 ease-out text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                    >
                      <span>Company Business Profile</span>
                      <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover/link:text-cyan-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
                    </a>
                  </li>
                  <li>
                    <Link
                      href="/#partners"
                      className="group/link flex items-center justify-between px-3 py-2 rounded-lg bg-neutral-900/30 border border-neutral-800/40 text-neutral-300 hover:text-cyan-300 hover:bg-neutral-850 hover:border-cyan-500/40 hover:translate-x-1 transition-all duration-200 ease-out text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                    >
                      <span>Regulatory Accreditations</span>
                      <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover/link:text-cyan-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={(e) => handleOpenGovernance("privacy", e)}
                      aria-haspopup="dialog"
                      aria-controls="governance-dialog"
                      className="group/link w-full flex items-center justify-between text-left px-3 py-2 rounded-lg bg-neutral-900/30 border border-neutral-800/40 text-neutral-300 hover:text-cyan-300 hover:bg-neutral-850 hover:border-cyan-500/40 hover:translate-x-1 transition-all duration-200 ease-out text-xs sm:text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                    >
                      <span>Privacy Policy &amp; GDPR</span>
                      <FileText className="w-3 h-3 text-neutral-500 group-hover/link:text-cyan-400 transition-colors" />
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={(e) => handleOpenGovernance("security", e)}
                      aria-haspopup="dialog"
                      aria-controls="governance-dialog"
                      className="group/link w-full flex items-center justify-between text-left px-3 py-2 rounded-lg bg-neutral-900/30 border border-neutral-800/40 text-neutral-300 hover:text-cyan-300 hover:bg-neutral-850 hover:border-cyan-500/40 hover:translate-x-1 transition-all duration-200 ease-out text-xs sm:text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                    >
                      <span>Data Security &amp; ISO Controls</span>
                      <Lock className="w-3 h-3 text-neutral-500 group-hover/link:text-cyan-400 transition-colors" />
                    </button>
                  </li>
                </ul>

                <span className="block font-mono text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2.5">
                  PLATFORM DIRECTIVES
                </span>
                <ul className="space-y-2 list-none p-0 m-0 font-sans text-sm">
                  <li>
                    <Link
                      href="/about"
                      className="group/link flex items-center justify-between px-3 py-2 rounded-lg bg-neutral-900/30 border border-neutral-800/40 text-neutral-300 hover:text-cyan-300 hover:bg-neutral-850 hover:border-cyan-500/40 hover:translate-x-1 transition-all duration-200 ease-out text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                    >
                      <span>Global Delivery SLA</span>
                      <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover/link:text-cyan-400 transition-colors" />
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={(e) => handleOpenGovernance("security", e)}
                      aria-haspopup="dialog"
                      aria-controls="governance-dialog"
                      className="group/link w-full flex items-center justify-between text-left px-3 py-2 rounded-lg bg-neutral-900/30 border border-neutral-800/40 text-neutral-300 hover:text-cyan-300 hover:bg-neutral-850 hover:border-cyan-500/40 hover:translate-x-1 transition-all duration-200 ease-out text-xs sm:text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                    >
                      <span>Zero-Trust Compliance</span>
                      <ShieldCheck className="w-3 h-3 text-neutral-500 group-hover/link:text-cyan-400 transition-colors" />
                    </button>
                  </li>
                </ul>
              </div>

              {/* Column 3: GLOBAL HUBS & DIRECT DESK CARDS */}
              <div>
                <h3 className="font-mono text-xs font-bold text-neutral-200 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" aria-hidden="true" />
                  <span>LOCATIONS &amp; HUBS</span>
                </h3>

                <div className="space-y-3 font-sans">
                  {/* Location Hub Cards */}
                  {GLOBAL_HUBS.map((hub) => (
                    <div
                      key={hub.title}
                      className="group/hub relative overflow-hidden rounded-xl bg-neutral-900/80 border border-neutral-800/80 p-3 hover:border-cyan-500/60 hover:bg-neutral-850 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(6,182,212,0.14)] transition-all duration-300"
                    >
                      {/* Top Accent Beam */}
                      <div
                        className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover/hub:opacity-100 transition-opacity duration-300"
                        aria-hidden="true"
                      />
                      <div className="flex items-start gap-2.5">
                        <div className="w-6 h-6 rounded-md bg-cyan-950/70 border border-cyan-800/50 text-cyan-400 group-hover/hub:bg-cyan-500 group-hover/hub:text-black flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span className="font-sans font-bold text-white text-xs group-hover/hub:text-cyan-300 transition-colors">
                              {hub.title}
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700/60">
                              {hub.badge}
                            </span>
                          </div>
                          <p className="text-neutral-400 text-[11px] leading-relaxed m-0 group-hover/hub:text-neutral-300 transition-colors">
                            {hub.address}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Direct Contact Cards with Phone Pulse & Mail */}
                  <div className="pt-2 space-y-2">
                    <a
                      href="tel:+8801970711632"
                      className="group/contact flex items-center gap-3 p-2.5 rounded-xl bg-neutral-900/90 border border-neutral-800 hover:border-cyan-500/60 hover:bg-neutral-850 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(6,182,212,0.2)] transition-all duration-200 block"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-cyan-950/70 border border-cyan-800/50 text-cyan-400 group-hover/contact:bg-cyan-500 group-hover/contact:text-black flex items-center justify-center shrink-0 transition-colors duration-200">
                          <Phone className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                            <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold">24/7 Operations Desk</span>
                          </div>
                          <span className="font-sans text-xs font-bold text-white group-hover/contact:text-cyan-300 transition-colors block">
                            +88 01970 711632
                          </span>
                        </div>
                      </div>
                    </a>

                    <a
                      href="mailto:info@netbanglaltd.com"
                      className="group/contact flex items-center gap-3 p-2.5 rounded-xl bg-neutral-900/90 border border-neutral-800 hover:border-cyan-500/60 hover:bg-neutral-850 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(6,182,212,0.2)] transition-all duration-200 block"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-cyan-950/70 border border-cyan-800/50 text-cyan-400 group-hover/contact:bg-cyan-500 group-hover/contact:text-black flex items-center justify-center shrink-0 transition-colors duration-200">
                          <Mail className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-mono uppercase text-cyan-400 font-semibold block">Official Ingress &amp; RFP</span>
                          <span className="font-sans text-xs font-bold text-white group-hover/contact:text-cyan-300 transition-colors block">
                            info@netbanglaltd.com
                          </span>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================
              MIDDLE METADATA BAR (LEGAL DIRECTORY & COPYRIGHT)
              ========================================================= */}
          <div className="pt-6 pb-6 border-t border-neutral-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-sans text-xs text-neutral-400">
            {/* Left: Legitimate Interactive Policy Modals Styled as Micro-Buttons */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={(e) => handleOpenGovernance("terms", e)}
                aria-haspopup="dialog"
                aria-controls="governance-dialog"
                className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-cyan-500/50 hover:bg-neutral-850 hover:text-cyan-300 transition-all duration-200 cursor-pointer text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={(e) => handleOpenGovernance("privacy", e)}
                aria-haspopup="dialog"
                aria-controls="governance-dialog"
                className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-cyan-500/50 hover:bg-neutral-850 hover:text-cyan-300 transition-all duration-200 cursor-pointer text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={(e) => handleOpenGovernance("security", e)}
                aria-haspopup="dialog"
                aria-controls="governance-dialog"
                className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-cyan-500/50 hover:bg-neutral-850 hover:text-cyan-300 transition-all duration-200 cursor-pointer text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
              >
                Data Security
              </button>
            </div>

            {/* Center: Authoritative Unified HQ Address */}
            <div className="text-left md:text-center text-neutral-400 text-xs">
              Level # 02 &amp; 03, House # 07, Road # 11, Block # L, Sector # 03, Aftabnagar, Dhaka-1212
            </div>

            {/* Right: Corporate Copyright */}
            <div className="text-left md:text-right text-neutral-400 text-xs">
              &copy; 2026 Net Bangla Limited. All Rights Reserved.
            </div>
          </div>
        </div>

        {/* Institutional Baseline */}
        <div className="w-full h-1 bg-gradient-to-r from-neutral-900 via-cyan-900/40 to-neutral-900" aria-hidden="true" />
      </footer>

      {/* Interactive Governance & Legal Compliance Dialog */}
      <GovernanceDialog
        isOpen={isGovernanceOpen}
        initialTab={governanceTab}
        onClose={() => setIsGovernanceOpen(false)}
        invokingElement={invokingElement}
      />
    </>
  );
};
