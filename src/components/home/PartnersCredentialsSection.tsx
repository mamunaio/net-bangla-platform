"use client";

import React from "react";
import Image from "next/image";
import {
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Award,
  Landmark,
  Building2,
  Lock,
  ArrowUpRight,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

interface CredentialItem {
  id: string;
  name: string;
  shortTitle: string;
  tag: string;
  authorityType: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  badge: string;
  memberType: string;
  desc: string;
  url: string;
  isStatutory?: boolean;
}

const CREDENTIALS: CredentialItem[] = [
  {
    id: "btrc",
    name: "BTRC",
    shortTitle: "Bangladesh Telecommunication Regulatory Commission",
    tag: "Statutory Regulatory Commission",
    authorityType: "Statutory Regulatory Compliance",
    icon: Landmark,
    logo: "/brand/btrc-logo.png",
    logoWidth: 355,
    logoHeight: 355,
    badge: "Statutory Call Center & BPO Operator",
    memberType: "Telecommunication & Call Center Regulations",
    desc: "Officially registered and operating in strict compliance with national telecommunication frameworks, sovereign data protection rules, and contact center regulations.",
    url: "https://www.btrc.gov.bd",
    isStatutory: true,
  },
  {
    id: "basis",
    name: "BASIS",
    shortTitle: "Bangladesh Association of Software & Information Services",
    tag: "Apex IT & Software Body",
    authorityType: "Apex Trade Association Membership",
    icon: Building2,
    logo: "/clients/basis-transparent.png",
    logoWidth: 750,
    logoHeight: 451,
    badge: "Verified Corporate Member",
    memberType: "Software & Information Services",
    desc: "Formal corporate membership adhering to national software quality standards, enterprise IT best practices, and ethical digital process delivery.",
    url: "https://basis.org.bd",
  },
  {
    id: "bacco",
    name: "BACCO",
    shortTitle: "Bangladesh Association of Contact Center & Outsourcing",
    tag: "Apex BPO Trade Body",
    authorityType: "Apex Trade Association Membership",
    icon: Award,
    logo: "/clients/BACCO.png",
    logoWidth: 842,
    logoHeight: 296,
    badge: "Verified Corporate Member",
    memberType: "Contact Center & Outsourcing",
    desc: "National industry leadership advancing business process outsourcing excellence, client data confidentiality, and world-class CX workforce scaling.",
    url: "https://bacco.org.bd",
  },
];

export const PartnersCredentialsSection: React.FC = () => {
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
      id="partners"
      className="py-16 sm:py-24 lg:py-28 bg-[#faf9f5] border-b border-[#e8e7e1] relative overflow-hidden"
      aria-label="Regulatory Governance & Industry Accreditations"
    >
      {/* Subtle Architectural Dot Grid Overlay */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#091e300d_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-[1380px] px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-950 font-sans text-xs tracking-wider font-semibold mb-5">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
            <span>Accreditations &bull; Regulatory Governance</span>
          </div>

          {/* Section Headline */}
          <h2 className="font-sans text-[32px] sm:text-[44px] lg:text-[48px] leading-[1.12] font-bold text-slate-950 tracking-[-0.03em] mb-4 text-balance">
            Statutory Governance &amp;{" "}
            <span className="text-cyan-700">
              Industry Accreditations
            </span>
          </h2>

          <p className="font-sans text-[15.5px] sm:text-[17.5px] text-slate-700 leading-[1.7] max-w-2xl mx-auto font-normal text-balance">
            Net Bangla Limited operates in formal compliance with the national telecommunications regulator and premier industry apex bodies, ensuring full statutory alignment and sovereign data integrity.
          </p>
        </div>

        {/* 3 Executive Credential Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {CREDENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                className="group relative rounded-[20px] sm:rounded-[24px] bg-white hover:bg-gradient-to-b hover:from-white hover:to-cyan-50/25 border border-[#e2e0d8] hover:border-cyan-400 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(8,145,178,0.15),0_4px_12px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-default select-none"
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
                  {/* Top Bar: Authority Classification & Brand Icon */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span
                      className={`font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-colors duration-200 ${
                        item.isStatutory
                          ? "bg-cyan-50 group-hover:bg-cyan-100/90 text-cyan-900 border-cyan-200/80 group-hover:border-cyan-300"
                          : "bg-slate-100/90 group-hover:bg-cyan-50/90 text-slate-700 group-hover:text-cyan-900 border-slate-200/80 group-hover:border-cyan-300"
                      }`}
                    >
                      {item.tag}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-cyan-50/90 group-hover:bg-cyan-600 border border-cyan-100 group-hover:border-cyan-600 text-cyan-800 group-hover:text-white flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 group-hover:shadow-[0_4px_16px_rgba(8,145,178,0.35)] transition-all duration-300">
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-3" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Centered High-Resolution Logo Showcase Deck */}
                  <div className="h-28 sm:h-32 w-full rounded-2xl bg-gradient-to-b from-slate-50/80 to-white group-hover:from-white group-hover:to-cyan-50/40 border border-[#e2e0d8] group-hover:border-cyan-300/80 flex items-center justify-center p-5 my-6 shadow-2xs transition-all duration-300">
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        src={item.logo}
                        alt={`${item.name} Official Logo - ${item.shortTitle}`}
                        width={item.logoWidth}
                        height={item.logoHeight}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 360px"
                        className="max-h-[64px] sm:max-h-[72px] w-auto max-w-[85%] object-contain filter group-hover:scale-110 transition-transform duration-300 ease-out"
                      />
                    </div>
                  </div>

                  {/* Entity Name & Statutory Title */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-sans text-2xl font-bold text-slate-950 group-hover:text-cyan-950 tracking-tight transition-colors">
                        {item.name}
                      </h3>
                      <span className="inline-flex shrink-0">
                        <CheckCircle2 className="w-4.5 h-4.5 text-cyan-600 group-hover:scale-110 transition-transform duration-200" aria-hidden="true" />
                        <span className="sr-only">Verified Credential</span>
                      </span>
                    </div>
                    <span className="font-sans text-xs sm:text-[13px] font-semibold text-slate-700 leading-snug block mb-3">
                      {item.shortTitle}
                    </span>
                    <p className="font-sans text-xs sm:text-[13px] text-slate-600 leading-[1.68] m-0 mb-6">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Footer: Verified Status & External Link with Signature Button Hover */}
                <div className="relative z-10 pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1.5 text-xs text-cyan-800 font-semibold font-mono">
                    <ShieldCheck className="w-4 h-4 text-cyan-600 shrink-0" aria-hidden="true" />
                    <span className="truncate max-w-[140px] sm:max-w-[170px]">{item.badge}</span>
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerMove={handleButtonPointerMove}
                    className="group/link relative overflow-hidden min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] text-xs font-semibold text-slate-800 hover:text-cyan-950 bg-slate-100 hover:bg-cyan-50 border border-slate-200 hover:border-cyan-400 shadow-2xs hover:shadow-[0_4px_14px_rgba(6,182,212,0.18)] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer"
                    title={`Visit official ${item.name} regulatory portal (opens in new tab)`}
                  >
                    {/* Cursor Spotlight */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover/link:opacity-100 transition-opacity duration-200 bg-[radial-gradient(80px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(6,182,212,0.15),transparent_75%)] motion-reduce:hidden"
                    />
                    <span className="relative z-10">Verify Portal</span>
                    <span className="relative z-10 w-5 h-5 rounded-[5px] bg-white group-hover/link:bg-cyan-600 text-slate-500 group-hover/link:text-white border border-slate-200 group-hover/link:border-cyan-500 flex items-center justify-center transition-all duration-200 shadow-2xs">
                      <ExternalLink className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" aria-hidden="true" />
                    </span>
                    <span className="sr-only">(opens in new tab)</span>
                  </a>
                </div>

                {/* Bottom Active Expansion Line */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[2.5px] w-0 group-hover:w-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                />
              </article>
            );
          })}
        </div>

        {/* Bottom Sovereign Quality & Governance Vault Banner with Signature Button */}
        <div className="p-6 sm:p-8 lg:p-10 rounded-[20px] sm:rounded-[24px] bg-slate-950 text-white flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 shadow-[0_24px_65px_rgba(15,23,42,0.28)] hover:shadow-[0_24px_70px_rgba(6,182,212,0.18)] relative overflow-hidden border border-slate-800 hover:border-cyan-500/50 group/banner transition-all duration-300">
          {/* Top Accent Beam */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover/banner:opacity-100 transition-opacity duration-300 z-20"
            aria-hidden="true"
          />

          {/* Subtle Ambient Radial Lighting Bloom */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 bg-gradient-to-br from-cyan-500/15 to-transparent rounded-full blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-950 border border-cyan-800/60 text-cyan-400 group-hover/banner:bg-cyan-600 group-hover/banner:text-white group-hover/banner:scale-105 group-hover/banner:shadow-[0_0_20px_rgba(6,182,212,0.5)] flex items-center justify-center shrink-0 shadow-inner transition-all duration-300">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-400">
                  Institutional Quality &bull; Sovereign Governance
                </span>
              </div>
              <h4 className="font-sans text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
                Statutory Regulatory Compliance &bull; Bank-Grade Data Confidentiality &bull; ISO 9001 &amp; ISO 27001 Aligned Controls
              </h4>
              <p className="font-sans text-xs text-slate-300 leading-relaxed font-normal mt-1 m-0">
                Fully authorized for enterprise telecommunication workflows, central bank operations, and Fortune 500 deployments.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-3 shrink-0 self-start lg:self-center">
            {/* Primary Action Button: Executive Cyan Precision Button */}
            <button
              type="button"
              onClick={(e) =>
                openEnquiry("Regulatory Governance & Compliance Consultation", e.currentTarget)
              }
              onPointerMove={handleButtonPointerMove}
              aria-haspopup="dialog"
              className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-[10px] bg-cyan-600 hover:bg-cyan-500 text-white font-sans text-xs sm:text-sm font-semibold tracking-wide border border-cyan-400/40 shadow-[0_4px_16px_rgba(6,182,212,0.35)] hover:shadow-[0_12px_32px_rgba(6,182,212,0.55),0_2px_8px_rgba(0,0,0,0.2)] active:scale-[0.98] transition-all duration-300 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {/* Slanted Internal Sheen Beam */}
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-750 ease-out bg-gradient-to-r from-transparent via-white/35 to-transparent motion-reduce:hidden"
                aria-hidden="true"
              />

              {/* Cursor Spotlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-200 bg-[radial-gradient(100px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(255,255,255,0.35),transparent_75%)] motion-reduce:hidden"
              />

              <span className="relative z-10 font-bold">Request Compliance Dossier</span>

              {/* Dedicated Arrow Tile */}
              <span
                aria-hidden="true"
                className="relative z-10 w-6 h-6 rounded-[6px] bg-cyan-700/80 group-hover/btn:bg-white group-hover/btn:text-cyan-900 border border-cyan-400/40 group-hover/btn:border-white flex items-center justify-center text-white transition-all duration-200 flex-shrink-0"
              >
                <ArrowUpRight className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
