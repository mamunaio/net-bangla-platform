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
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { GovernanceDialog, GovernanceTab } from "@/components/dialogs/GovernanceDialog";

// Enterprise Social Hubs (authoritative corporate channels with high-contrast visible icons)
const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/net-bangla-limited",
    icon: (
      <svg className="w-4 h-4 fill-white group-hover:fill-cyan-400 transition-colors" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/netbanglaltd",
    icon: (
      <svg className="w-4 h-4 fill-white group-hover:fill-cyan-400 transition-colors" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    name: "X (formerly Twitter)",
    href: "https://twitter.com/netbanglaltd",
    icon: (
      <svg className="w-3.5 h-3.5 fill-white group-hover:fill-cyan-400 transition-colors" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com/netbanglaltd",
    icon: (
      <svg className="w-4 h-4 fill-none stroke-white stroke-2 group-hover:stroke-cyan-400 transition-colors" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="#ffffff" stroke="none" />
      </svg>
    ),
  },
];

// Sovereign Accreditation Partners
const TRUST_PARTNERS = [
  { name: "BTRC", label: "Telecom Licensed Operator", icon: Landmark },
  { name: "BASIS", label: "Apex IT Member", icon: ShieldCheck },
  { name: "BACCO", label: "Apex BPO Member", icon: Award },
];

// Billable BPO & Technology Service Lines (grammar & typos corrected)
const SERVICE_LINES = [
  "Contact Center Services",
  "B2B & B2C Lead Generation",
  "Search Engine Optimization (SEO)",
  "Digital Marketing",
  "Data Processing & Back Office",
  "Finance & Accounting (F&A) BPO",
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

  return (
    <>
      <footer
        className="bg-[#000000] text-white pt-16 sm:pt-20 lg:pt-24 pb-0 overflow-hidden"
        aria-label="Net Bangla Limited Global Footer"
      >
        <div className="site-wrap">
          {/* =========================================================
              TOP SECTION: BRAND (LEFT) + NAVIGATION MATRIX (RIGHT)
              ========================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pb-16 sm:pb-20">
            {/* LEFT COLUMN: BRAND, HEADLINE, MISSION, SOCIALS, ACCREDITATIONS (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                {/* Logo without Next.js LCP priority antipattern */}
                <Link
                  href="/"
                  className="inline-block mb-6 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                  aria-label="Net Bangla Limited Home"
                >
                  <div className="relative w-48 sm:w-56 h-11 flex items-center">
                    <Image
                      src="/brand/net-bangla-logo-white.svg"
                      alt="Net Bangla Limited Logo"
                      fill
                      sizes="224px"
                      className="object-contain object-left"
                    />
                  </div>
                </Link>

                {/* Crisp Enterprise Headline without AI Gradient Slop */}
                <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white tracking-tight m-0 mb-4 text-balance">
                  Empowering Business for <br className="hidden sm:inline" />
                  <span className="text-white">Sustained Growth</span>
                </h2>

                {/* Mission Paragraph */}
                <p className="font-sans text-sm sm:text-base leading-relaxed text-neutral-300 max-w-lg mb-8 text-balance">
                  Your Trusted Outsourcing Partner. Delivering omnichannel contact center operations, finance BPO, IT enabled services, and AI automation globally across government, telecom, banking, healthcare, and enterprise sectors.
                </p>

                {/* Social Media Row: Refined Muted Dark Tiles with Tactile Micro-Interactions */}
                <div className="flex items-center gap-2.5 mb-10">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${item.name} (opens in a new tab)`}
                      aria-label={`${item.name} (opens in a new tab)`}
                      className="group w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-700/80 hover:bg-neutral-800 hover:border-cyan-400 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(6,182,212,0.25)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out flex items-center justify-center cursor-pointer shadow-xs"
                    >
                      {item.icon}
                      <span className="sr-only">(opens in new tab)</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Sovereign Accreditation Tiles */}
              <div className="pt-6 border-t border-neutral-800/80">
                <span className="block font-sans text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-3">
                  Accredited &amp; Licensed Operator
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {TRUST_PARTNERS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.name}
                        title={`${item.name} - ${item.label}`}
                        className="h-9 px-3 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-cyan-500/50 hover:bg-neutral-850 hover:-translate-y-0.5 transition-[transform,border-color,background-color] duration-200 ease-out flex items-center gap-2 text-neutral-200 cursor-default"
                      >
                        <Icon className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                        <span className="font-mono text-xs font-bold tracking-wider text-white">
                          {item.name}
                        </span>
                        <span className="text-[11px] text-neutral-400 hidden sm:inline">
                          &bull; {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMNS: STRUCTURED ENTERPRISE NAVIGATION (7 Cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
              {/* Column 1: SOLUTIONS & SERVICES */}
              <div>
                <h3 className="font-mono text-xs font-bold text-neutral-200 uppercase tracking-wider mb-4">
                  SOLUTIONS
                </h3>

                <div className="mb-6">
                  <span className="block font-mono text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                    BY SERVICE
                  </span>
                  <ul className="space-y-3 list-none p-0 m-0 font-sans text-sm">
                    {SERVICE_LINES.map((service) => (
                      <li key={service}>
                        <button
                          type="button"
                          onClick={(e) => openEnquiry(`${service} - Enquiry`, e.currentTarget)}
                          aria-haspopup="dialog"
                          aria-controls="enquiry-dialog"
                          className="text-left text-neutral-300 hover:text-cyan-300 hover:translate-x-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded transition-[color,transform] duration-200 ease-out cursor-pointer leading-relaxed block"
                        >
                          {service}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Column 2: RESOURCES & COMPLIANCE */}
              <div>
                <h3 className="font-mono text-xs font-bold text-neutral-200 uppercase tracking-wider mb-4">
                  RESOURCES
                </h3>

                <ul className="space-y-3 list-none p-0 m-0 font-sans text-sm mb-6">
                  <li>
                    <Link
                      href="/about"
                      className="text-neutral-300 hover:text-cyan-300 hover:translate-x-1 transition-[color,transform] duration-200 ease-out leading-relaxed block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={(e) => openEnquiry("Contact Advisory - Enquiry", e.currentTarget)}
                      aria-haspopup="dialog"
                      aria-controls="enquiry-dialog"
                      className="text-left text-neutral-300 hover:text-cyan-300 hover:translate-x-1 transition-[color,transform] duration-200 ease-out leading-relaxed block cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
                    >
                      Contact Advisory
                    </button>
                  </li>
                  <li>
                    <Link
                      href="/about#company"
                      className="text-neutral-300 hover:text-cyan-300 hover:translate-x-1 transition-[color,transform] duration-200 ease-out leading-relaxed block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
                    >
                      Company Business Profile
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#partners"
                      className="text-neutral-300 hover:text-cyan-300 hover:translate-x-1 transition-[color,transform] duration-200 ease-out leading-relaxed block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
                    >
                      Regulatory Accreditations
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={(e) => handleOpenGovernance("privacy", e)}
                      aria-haspopup="dialog"
                      aria-controls="governance-dialog"
                      className="text-left text-neutral-300 hover:text-cyan-300 hover:translate-x-1 transition-[color,transform] duration-200 ease-out leading-relaxed block cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
                    >
                      Privacy Policy &amp; GDPR
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={(e) => handleOpenGovernance("security", e)}
                      aria-haspopup="dialog"
                      aria-controls="governance-dialog"
                      className="text-left text-neutral-300 hover:text-cyan-300 hover:translate-x-1 transition-[color,transform] duration-200 ease-out leading-relaxed block cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
                    >
                      Data Security &amp; ISO Controls
                    </button>
                  </li>
                </ul>

                <span className="block font-mono text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2.5">
                  PLATFORM DIRECTIVES
                </span>
                <ul className="space-y-2.5 list-none p-0 m-0 font-sans text-sm">
                  <li>
                    <Link
                      href="/about"
                      className="text-neutral-300 hover:text-cyan-300 hover:translate-x-1 transition-[color,transform] duration-200 ease-out block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
                    >
                      Global Delivery SLA
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={(e) => handleOpenGovernance("security", e)}
                      aria-haspopup="dialog"
                      aria-controls="governance-dialog"
                      className="text-left text-neutral-300 hover:text-cyan-300 hover:translate-x-1 transition-[color,transform] duration-200 ease-out block cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
                    >
                      Zero-Trust Compliance
                    </button>
                  </li>
                </ul>
              </div>

              {/* Column 3: GLOBAL HUBS & DIRECT CONTACT */}
              <div>
                <h3 className="font-mono text-xs font-bold text-neutral-200 uppercase tracking-wider mb-4">
                  LOCATIONS
                </h3>

                <div className="space-y-5 font-sans">
                  {/* Bangladesh Global HQ */}
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-white text-sm mb-1">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span>Dhaka (Global HQ)</span>
                    </div>
                    <p className="text-neutral-300 leading-relaxed m-0 text-xs">
                      Level # 02 &amp; 03, House # 07, Road # 11, Block # L, Sector # 03, Aftabnagar, Dhaka-1212, Bangladesh
                    </p>
                  </div>

                  {/* Denmark Liaison */}
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-white text-sm mb-1">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span>Denmark Office</span>
                    </div>
                    <p className="text-neutral-300 leading-relaxed m-0 text-xs">
                      Thuresensgade 9 A, 5000 Odense C, Denmark
                    </p>
                  </div>

                  {/* Canada Liaison */}
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-white text-sm mb-1">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span>Canada Office</span>
                    </div>
                    <p className="text-neutral-300 leading-relaxed m-0 text-xs">
                      STYA Consulting Inc., Montreal, QC, Canada
                    </p>
                  </div>

                  {/* Direct Contact Ingress */}
                  <div className="pt-3 border-t border-neutral-800 text-xs space-y-1.5">
                    <a
                      href="tel:+8801970711632"
                      className="group flex items-center gap-2 text-neutral-200 hover:text-cyan-300 hover:translate-x-1 font-medium transition-[color,transform] duration-200 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded py-0.5"
                    >
                      <Phone className="w-3.5 h-3.5 text-cyan-400 group-hover:text-cyan-300 shrink-0 transition-colors duration-200" aria-hidden="true" />
                      <span>+88 01970 711632</span>
                    </a>
                    <a
                      href="mailto:info@netbanglaltd.com"
                      className="group flex items-center gap-2 text-neutral-300 hover:text-cyan-300 hover:translate-x-1 transition-[color,transform] duration-200 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded py-0.5"
                    >
                      <Mail className="w-3.5 h-3.5 text-cyan-400 group-hover:text-cyan-300 shrink-0 transition-colors duration-200" aria-hidden="true" />
                      <span>info@netbanglaltd.com</span>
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
            {/* Left: Legitimate Interactive Policy Modals */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={(e) => handleOpenGovernance("terms", e)}
                aria-haspopup="dialog"
                aria-controls="governance-dialog"
                className="hover:text-cyan-400 transition-colors duration-150 cursor-pointer text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={(e) => handleOpenGovernance("privacy", e)}
                aria-haspopup="dialog"
                aria-controls="governance-dialog"
                className="hover:text-cyan-400 transition-colors duration-150 cursor-pointer text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={(e) => handleOpenGovernance("security", e)}
                aria-haspopup="dialog"
                aria-controls="governance-dialog"
                className="hover:text-cyan-400 transition-colors duration-150 cursor-pointer text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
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

        {/* Refined Institutional Baseline */}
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
