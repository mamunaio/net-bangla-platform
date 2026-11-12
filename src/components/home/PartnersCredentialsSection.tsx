"use client";

import React from "react";
import Image from "next/image";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const PartnersCredentialsSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#faf9f5] border-b border-[#e8e7e1]" id="partners">
      <div className="site-wrap">
        <GsapReveal>
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5c4eb4] font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5c4eb4]" aria-hidden="true" />
            <span>06 / Industry Affiliations</span>
          </div>

          <div className="max-w-[760px] mb-12 sm:mb-16">
            <h2 className="font-serif text-[38px] sm:text-[48px] md:text-[54px] leading-[1.08] tracking-[-0.03em] font-normal text-[#18181b] m-0 mb-4 text-balance">
              Industry Association Memberships
            </h2>
            <p className="font-sans text-[16px] sm:text-[18px] leading-[1.65] text-[#575961] m-0">
              Our professional delivery is aligned with national trade bodies fostering governance, operational standards, and digital growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* BASIS Logo Card */}
            <div className="p-8 sm:p-10 rounded-[20px] bg-white border border-[#e8e7e1] shadow-2xs hover:border-[#18181b]/20 transition-all flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8c8c93] block mb-6">
                  TRADE ASSOCIATION · SOFTWARE & IT SERVICES
                </span>
                <div className="relative w-full h-[72px] flex items-center justify-start mb-6">
                  <Image
                    src="/brand/basis-logo.jpg"
                    alt="BASIS - Bangladesh Association of Software and Information Services"
                    width={750}
                    height={357}
                    className="max-h-[58px] w-auto max-w-full object-contain"
                  />
                </div>
                <h3 className="font-sans text-[18px] font-semibold text-[#18181b] m-0 mb-2">
                  BASIS Member
                </h3>
                <p className="font-sans text-[13px] leading-[1.7] text-[#575961] m-0">
                  Bangladesh Association of Software and Information Services. Formal association supporting enterprise technology delivery and software standards.
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-[#f0eee6]">
                <span className="font-mono text-[11px] text-[#5c4eb4] font-medium">
                  Verified Member Entity
                </span>
              </div>
            </div>

            {/* BACCO Logo Card */}
            <div className="p-8 sm:p-10 rounded-[20px] bg-white border border-[#e8e7e1] shadow-2xs hover:border-[#18181b]/20 transition-all flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8c8c93] block mb-6">
                  TRADE ASSOCIATION · BPO & CONTACT CENTER
                </span>
                <div className="relative w-full h-[72px] flex items-center justify-start mb-6">
                  <Image
                    src="/brand/bacco-logo.png"
                    alt="BACCO - Bangladesh Association of Contact Center & Outsourcing"
                    width={300}
                    height={105}
                    className="max-h-[58px] w-auto max-w-full object-contain"
                  />
                </div>
                <h3 className="font-sans text-[18px] font-semibold text-[#18181b] m-0 mb-2">
                  BACCO Member
                </h3>
                <p className="font-sans text-[13px] leading-[1.7] text-[#575961] m-0">
                  Bangladesh Association of Contact Center & Outsourcing. National trade association advancing business process outsourcing standards and operational excellence.
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-[#f0eee6]">
                <span className="font-mono text-[11px] text-[#5c4eb4] font-medium">
                  Verified Member Entity
                </span>
              </div>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};
