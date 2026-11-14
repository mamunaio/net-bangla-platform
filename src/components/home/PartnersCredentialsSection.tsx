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
} from "lucide-react";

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
    authorityType: "Statutory Regulatory Licensing",
    icon: Landmark,
    logo: "/brand/btrc-logo.png",
    logoWidth: 355,
    logoHeight: 355,
    badge: "Licensed Call Center & BPO Operator",
    memberType: "Telecommunication & Call Center Licensing",
    desc: "Officially registered and licensed operator compliant with national telecommunication frameworks, sovereign data protection rules, and contact center regulations.",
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

      <div className="site-wrap relative z-10">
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
            Net Bangla Limited operates under formal licensing from the national telecommunications regulator and premier industry apex bodies, ensuring full statutory compliance and sovereign data integrity.
          </p>
        </div>

        {/* 3 Executive Credential Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {CREDENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                className="group relative rounded-[28px] sm:rounded-[36px] bg-white border border-[#e2e0d8] hover:border-cyan-400/60 shadow-[0_12px_35px_rgba(0,0,0,0.04)] hover:shadow-[0_24px_55px_rgba(8,145,178,0.1),0_4px_14px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 transition-[transform,box-shadow,border-color] duration-300 p-6 sm:p-8 flex flex-col justify-between overflow-hidden cursor-default"
              >
                {/* Top Illuminated Accent Beam */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />

                <div>
                  {/* Top Bar: Authority Classification & Brand Icon */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span
                      className={`font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-[background-color,border-color,color] duration-200 ${
                        item.isStatutory
                          ? "bg-cyan-50 group-hover:bg-cyan-100/90 text-cyan-900 border-cyan-200/80"
                          : "bg-slate-100/90 group-hover:bg-cyan-50/90 text-slate-700 group-hover:text-cyan-900 border-slate-200/80 group-hover:border-cyan-200"
                      }`}
                    >
                      {item.tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-cyan-50/90 group-hover:bg-cyan-600 border border-cyan-100 group-hover:border-cyan-600 text-cyan-800 group-hover:text-white flex items-center justify-center shrink-0 shadow-2xs transition-[background-color,border-color,color] duration-250">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Centered High-Resolution Logo Showcase Deck */}
                  <div className="h-28 sm:h-32 w-full rounded-2xl bg-gradient-to-b from-slate-50/80 to-white border border-[#e2e0d8] group-hover:border-cyan-200/80 flex items-center justify-center p-5 my-6 shadow-2xs transition-colors duration-200">
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        src={item.logo}
                        alt={`${item.name} Official Logo - ${item.shortTitle}`}
                        width={item.logoWidth}
                        height={item.logoHeight}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 360px"
                        className="max-h-[64px] sm:max-h-[72px] w-auto max-w-[85%] object-contain filter group-hover:scale-[1.04] transition-transform duration-300"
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

                {/* Footer: Verified Status & External Link with 44px Touch Target */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1.5 text-xs text-cyan-800 font-semibold font-mono">
                    <ShieldCheck className="w-4 h-4 text-cyan-600 shrink-0" aria-hidden="true" />
                    <span className="truncate max-w-[140px] sm:max-w-[170px]">{item.badge}</span>
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-slate-700 hover:text-cyan-950 bg-slate-50 hover:bg-cyan-50/70 border border-slate-200 hover:border-cyan-300 active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer"
                    title={`Visit official ${item.name} regulatory portal (opens in new tab)`}
                  >
                    <span>Verify Portal</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover/link:text-cyan-700 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-[color,transform] duration-200" aria-hidden="true" />
                    <span className="sr-only">(opens in new tab)</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Sovereign Quality & Governance Vault Banner */}
        <div className="p-6 sm:p-8 lg:p-10 rounded-[28px] sm:rounded-[36px] bg-slate-950 text-white flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 shadow-[0_24px_65px_rgba(15,23,42,0.28)] relative overflow-hidden border border-slate-800/90 hover:border-cyan-500/40 group/banner transition-[border-color,box-shadow] duration-300">
          {/* Subtle Ambient Radial Lighting Bloom */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 bg-gradient-to-br from-cyan-500/15 to-transparent rounded-full blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-950 border border-cyan-800/60 text-cyan-400 flex items-center justify-center shrink-0 shadow-inner">
              <Lock className="w-5 h-5 text-cyan-400" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-400">
                  Institutional Quality &bull; Sovereign Governance
                </span>
              </div>
              <h4 className="font-sans text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
                100% BTRC Licensed &bull; Bank-Grade Data Confidentiality &bull; ISO 9001 &amp; ISO 27001 Aligned Controls
              </h4>
              <p className="font-sans text-xs text-slate-300 leading-relaxed font-normal mt-1 m-0">
                Fully authorized for national telecommunication trunks, central bank operations, and Fortune 500 enterprise deployments.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-xs font-mono font-semibold text-slate-200 bg-slate-900 px-4 py-2.5 rounded-full border border-slate-800 shrink-0 self-start lg:self-center shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>Audited &amp; Statutory Approved</span>
          </div>
        </div>
      </div>
    </section>
  );
};
