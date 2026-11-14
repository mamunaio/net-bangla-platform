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
    desc: "Officially registered and licensed operator compliant with national telecommunication frameworks, data sovereignty rules, and contact center regulations.",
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
    desc: "Formal corporate membership adhering to national software quality standards, enterprise IT best practices, and ethical digital delivery.",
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
      className="py-16 sm:py-24 lg:py-28 bg-[#faf9f5] border-b border-[#e8e7e1]"
      aria-label="Regulatory Governance & Industry Accreditations"
    >
      <div className="site-wrap">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs text-slate-800 text-xs tracking-wider uppercase font-semibold mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            <span>Accreditations &bull; Regulatory Governance</span>
          </div>

          {/* Section Headline */}
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] leading-tight font-bold text-slate-950 tracking-tight mb-4 text-balance">
            Regulatory Governance &amp; Industry Accreditations
          </h2>

          <p className="font-sans text-base sm:text-lg text-slate-600 leading-relaxed text-balance">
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
                className="relative rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-[box-shadow,border-color] duration-200 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Authority Classification & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`text-xs uppercase tracking-wider font-semibold px-2.5 py-1 rounded-md border ${item.isStatutory
                          ? "bg-amber-50 text-amber-900 border-amber-200/90"
                          : "bg-slate-100 text-slate-700 border-slate-200"
                        }`}
                    >
                      {item.tag}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 flex items-center justify-center">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Centered High-Resolution Logo Dock */}
                  <div className="h-24 sm:h-28 w-full rounded-xl bg-slate-50/80 border border-slate-100 flex items-center justify-center p-4 mb-6">
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        src={item.logo}
                        alt={`${item.name} Official Logo - ${item.shortTitle}`}
                        width={item.logoWidth}
                        height={item.logoHeight}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 360px"
                        className="max-h-[58px] sm:max-h-[64px] w-auto max-w-[85%] object-contain"
                      />
                    </div>
                  </div>

                  {/* Entity Name & Full Statutory Title */}
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-sans text-xl sm:text-2xl font-bold text-slate-950 tracking-tight m-0">
                        {item.name}
                      </h3>
                      <span className="inline-flex shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                        <span className="sr-only">Verified Credential</span>
                      </span>
                    </div>
                    <span className="font-sans text-xs sm:text-sm font-medium text-slate-600 leading-snug block">
                      {item.shortTitle}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-sm leading-relaxed text-slate-600 m-0 mb-6">
                    {item.desc}
                  </p>
                </div>

                {/* Footer: Verified Status & External Link with 44px Touch Target */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>{item.badge}</span>
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 border border-slate-200/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                    title={`Visit official ${item.name} portal (opens in a new tab)`}
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                    <span className="sr-only">(opens in new tab)</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Institutional Quality Guarantee Banner */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 shrink-0">
              <Lock className="w-5 h-5 text-slate-700" aria-hidden="true" />
            </div>
            <div>
              <span className="block text-xs uppercase tracking-wider text-slate-600 font-semibold mb-0.5">
                Institutional Quality &amp; Governance
              </span>
              <span className="block font-sans text-sm sm:text-base font-bold text-slate-950 leading-snug">
                100% BTRC Licensed &bull; Bank-Grade Data Confidentiality &bull; ISO 9001 &amp; ISO/IEC 27001 Aligned Controls
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-full border border-slate-200 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>Audited &amp; Regulatory Approved</span>
          </div>
        </div>
      </div>
    </section>
  );
};
