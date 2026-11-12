"use client";

import React from "react";
import Image from "next/image";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const PartnersCredentialsSection: React.FC = () => {
  const partners = ["infobip", "Serimag", "elitbuzz", "AllGoVision", "Techshino"];

  return (
    <section className="py-20 md:py-28 bg-[#f3f7f9] border-b border-[#d6dfe4]" id="partners">
      <div className="site-wrap">
        <GsapReveal>
          <SectionHeading
            label="07 / PROFESSIONAL NETWORK"
            title={
              <>
                Connected by
                <br />
                enterprise expertise.
              </>
            }
            description="Our service engagements are backed by established industry relationships and formal industry affiliations."
          />

          {/* Partner Typographic Strip */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#d8e2eb] shadow-[0_2px_12px_rgba(16,43,64,0.03)] mb-12">
            <span className="text-[10px] uppercase tracking-[1.6px] font-bold text-[#7a93a4] block mb-5 text-center sm:text-left">
              Collaborative Ecosystem & Technology Affiliations
            </span>
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-6 sm:gap-10 text-[#476174] text-[20px] sm:text-[26px] font-bold tracking-tight select-none">
              {partners.map((partner) => (
                <span
                  key={partner}
                  className="hover:text-[#105680] transition-colors duration-200"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>

          {/* Professional Memberships & Credentials */}
          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr] gap-6 sm:gap-8 items-center pt-8 border-t border-[#d8e2eb]">
            <div>
              <span className="text-[10px] uppercase tracking-[1.6px] font-bold text-[#14628e] block mb-2">
                Industry Affiliations
              </span>
              <h3 className="text-[20px] sm:text-[22px] font-semibold text-[#102b40] m-0 mb-3 leading-snug">
                National IT & BPO Accreditations
              </h3>
              <p className="text-[13px] leading-[1.8] text-[#566776] m-0 mb-3">
                The company’s supplied materials include BASIS and BACCO membership certificates for 2025.
              </p>
              <p className="text-[11px] text-[#7d93a2] italic m-0">
                These files do not establish current membership validity; updated status will be confirmed prior to final publication.
              </p>
            </div>

            {/* BASIS Logo Card */}
            <div className="bg-white p-6 rounded-xl border border-[#d8e2eb] flex flex-col justify-between h-[154px] shadow-xs hover:border-[#b4cddc] transition-all">
              <div className="relative w-full h-[60px] flex items-center justify-center">
                <Image
                  src="/brand/basis-logo.jpg"
                  alt="BASIS - Bangladesh Association of Software and Information Services"
                  width={750}
                  height={357}
                  className="max-h-[52px] w-auto max-w-full object-contain"
                />
              </div>
              <div className="border-t border-[#edf2f6] pt-2 text-center">
                <small className="block text-[10px] uppercase tracking-[1px] text-[#556c7d] font-semibold">
                  Software & Information Services
                </small>
              </div>
            </div>

            {/* BACCO Logo Card */}
            <div className="bg-white p-6 rounded-xl border border-[#d8e2eb] flex flex-col justify-between h-[154px] shadow-xs hover:border-[#b4cddc] transition-all">
              <div className="relative w-full h-[60px] flex items-center justify-center">
                <Image
                  src="/brand/bacco-logo.png"
                  alt="BACCO - Bangladesh Association of Contact Center & Outsourcing"
                  width={300}
                  height={105}
                  className="max-h-[52px] w-auto max-w-full object-contain"
                />
              </div>
              <div className="border-t border-[#edf2f6] pt-2 text-center">
                <small className="block text-[10px] uppercase tracking-[1px] text-[#556c7d] font-semibold">
                  Contact Center & Outsourcing
                </small>
              </div>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};
